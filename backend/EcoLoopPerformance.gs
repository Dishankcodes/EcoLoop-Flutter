/**
 * EcoLoop backend performance add-on.
 *
 * HOW TO INSTALL
 * 1. In the Apps Script editor, add a new script file named "EcoLoopPerformance"
 *    and paste this whole file into it. It must be listed BELOW Code.gs.
 * 2. Do not change Code.gs. Functions in this file replace the functions with
 *    the same names in Code.gs (in Apps Script, the later file wins).
 * 3. Deploy > Manage deployments > edit the EXISTING web-app deployment >
 *    Version: "New version" > Deploy. (Do not create a new deployment; that
 *    would change the /exec URL used by the app.)
 * 4. Check: open <your /exec URL>?path=/health — the reply must contain
 *    "performancePatch". If it does not, this file is above Code.gs.
 *
 * WHAT IT CHANGES (speed only — same routes, same responses, same rules)
 * - The spreadsheet is opened once per request instead of on every read.
 * - Each sheet is read at most once per request; any write to a sheet clears
 *   that sheet's copy so later reads in the same request see the change.
 * - Row updates/deletes re-check the target row directly before writing, so
 *   a concurrent change by another request is never overwritten.
 * - New IDs are always calculated from the live sheet.
 * - Session "lastUsedAt" is written at most once every 15 minutes instead of
 *   on every single request.
 * - Donation rewards are no longer rewritten on every Rewards/Eco Impact visit
 *   when nothing changed (same result, fewer writes).
 * - GET /products is kept in Apps Script's cache for up to 60 seconds and is
 *   refreshed immediately whenever products, sellers, reviews, categories,
 *   portfolio or followers change through the API.
 *
 * BUG FIXES (version 2)
 * - Unpaid Razorpay checkouts older than 60 minutes are cancelled and their
 *   reserved stock is released (skipped if Razorpay shows any payment).
 *   Runs before each checkout and, after step 5 below, every 15 minutes.
 * - Artists can no longer move an order status backwards (same rule as the
 *   user seller screen).
 * - Product create/edit validate status, price, quantity, listing type,
 *   condition and category. Artist photo removal on edit now works.
 * - AI chat: faster (minimal thinking, no lock on save, fewer sheet calls),
 *   longer complete answers, model fallback, accurate EcoLoop facts.
 *
 * 5. One time only: in the editor choose the function
 *    installReservationCleanupTrigger and press Run (approve permissions).
 */

var PERF_PATCH_VERSION = '5';

// Sheets whose changes affect the public GET /products response.
var PRODUCT_LISTING_SHEETS_ = {
  Products: true, Categories: true, Users: true, Artists: true,
  Reviews: true, Portfolio: true, Followers: true
};

var PRODUCTS_CACHE_SECONDS_ = 60;
var SESSION_TOUCH_MINUTES_ = 15;

var REQUEST_STATE_ = { spreadsheet: null, sheets: {}, tables: {} };

function resetRequestCache_() {
  REQUEST_STATE_ = { spreadsheet: null, sheets: {}, tables: {} };
}

function invalidateSheetCache_(sheetName) {
  delete REQUEST_STATE_.tables[sheetName];
}

function invalidateAllSheetCaches_() {
  REQUEST_STATE_.tables = {};
}

// ---------------------------------------------------------------------------
// Entry points
// ---------------------------------------------------------------------------

function doGet(e) {
  resetRequestCache_();
  const params = e && e.parameter ? e.parameter : {};
  const path = normalizePath_(params.path || params.route || (e && e.pathInfo) || '/');
  if (path === '/health' && !params._method) {
    return response_({
      service: 'EcoLoop API',
      status: 'ok',
      time: now_(),
      performancePatch: PERF_PATCH_VERSION
    });
  }
  return processRequest_(e, 'GET');
}

function doPost(e) {
  resetRequestCache_();
  return processRequest_(e, 'POST');
}

// ---------------------------------------------------------------------------
// Spreadsheet access
// ---------------------------------------------------------------------------

function spreadsheet_() {
  if (REQUEST_STATE_.spreadsheet) return REQUEST_STATE_.spreadsheet;
  let spreadsheet = null;
  if (SPREADSHEET_ID) {
    spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  } else {
    spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) throw new Error('Spreadsheet not found. Set SPREADSHEET_ID.');
  }
  REQUEST_STATE_.spreadsheet = spreadsheet;
  return spreadsheet;
}

function getSheet_(name) {
  const cached = REQUEST_STATE_.sheets[name];
  if (cached) return cached;
  const sheet = spreadsheet_().getSheetByName(name);
  if (!sheet) throw new Error('Sheet "' + name + '" not found. Run setup().');
  REQUEST_STATE_.sheets[name] = sheet;
  return sheet;
}

/** Whole-sheet values, read at most once per request until the sheet is written. */
function sheetTable_(sheetName) {
  const cached = REQUEST_STATE_.tables[sheetName];
  if (cached) return cached;
  const values = getSheet_(sheetName).getDataRange().getValues();
  const table = { values: values, headers: values.length ? values[0] : [] };
  REQUEST_STATE_.tables[sheetName] = table;
  return table;
}

function afterSheetWrite_(sheetName, updates) {
  invalidateSheetCache_(sheetName);
  if (!PRODUCT_LISTING_SHEETS_[sheetName]) return;
  // A product view counter alone does not need to refresh the listing cache.
  if (sheetName === 'Products' && updates) {
    const keys = Object.keys(updates).filter(function (key) {
      return key !== 'views' && key !== 'updatedAt';
    });
    if (!keys.length) return;
  }
  bumpProductsCacheVersion_();
}

// ---------------------------------------------------------------------------
// Row helpers (same results as Code.gs)
// ---------------------------------------------------------------------------

function getRows_(sheetName) {
  const values = sheetTable_(sheetName).values;
  if (values.length <= 1) return [];

  const headers = values[0];
  return values.slice(1)
    .filter(function (row) {
      return row.some(function (value) { return value !== ''; });
    })
    .map(function (row) {
      const object = {};
      headers.forEach(function (header, index) {
        object[header] = row[index];
      });
      return object;
    });
}

function find_(sheetName, field, value) {
  const rows = getRows_(sheetName);
  const target = String(value);

  return rows.find(function (row) {
    return String(row[field]) === target;
  }) || null;
}

function append_(sheetName, object) {
  const sheet = getSheet_(sheetName);
  // Headers are read live so newly added columns are always respected.
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

  const row = headers.map(function (header) {
    return object[header] !== undefined ? object[header] : '';
  });

  sheet.appendRow(row);
  afterSheetWrite_(sheetName, null);
}

/**
 * Finds the 1-based sheet row for an ID. Uses this request's copy of the sheet
 * to locate it, then confirms the ID directly in the live sheet. If the row
 * moved (another request inserted/deleted rows), it rescans the live sheet.
 */
function locateRow_(sheetName, idField, id) {
  const sheet = getSheet_(sheetName);
  const table = sheetTable_(sheetName);
  const headers = table.headers;
  const idIndex = headers.indexOf(idField);
  if (idIndex < 0) return { idIndex: -1 };

  for (let i = 1; i < table.values.length; i++) {
    if (String(table.values[i][idIndex]) === String(id)) {
      const rowNumber = i + 1;
      if (rowNumber <= sheet.getLastRow()) {
        const liveId = sheet.getRange(rowNumber, idIndex + 1).getValue();
        if (String(liveId) === String(id)) {
          return { idIndex: idIndex, rowNumber: rowNumber, headers: headers };
        }
      }
      break;
    }
  }

  // Fall back to a live full scan, exactly like the original helpers.
  invalidateSheetCache_(sheetName);
  const live = sheetTable_(sheetName);
  const liveIdIndex = live.headers.indexOf(idField);
  if (liveIdIndex < 0) return { idIndex: -1 };
  for (let j = 1; j < live.values.length; j++) {
    if (String(live.values[j][liveIdIndex]) === String(id)) {
      return { idIndex: liveIdIndex, rowNumber: j + 1, headers: live.headers };
    }
  }
  return { idIndex: liveIdIndex, rowNumber: -1, headers: live.headers };
}

function update_(sheetName, idField, id, updates) {
  const sheet = getSheet_(sheetName);
  const table = sheetTable_(sheetName);
  if (table.values.length <= 1) {
    invalidateSheetCache_(sheetName);
    if (sheetTable_(sheetName).values.length <= 1) throw apiError_(404, 'Record not found.');
  }

  const location = locateRow_(sheetName, idField, id);
  if (location.idIndex < 0) throw new Error('ID field not found: ' + idField);
  if (location.rowNumber < 0) throw apiError_(404, 'Record not found.');

  const headers = location.headers;
  // Read the live row right before writing so other columns are never
  // overwritten with older values from earlier in this request.
  const range = sheet.getRange(location.rowNumber, 1, 1, headers.length);
  const row = range.getValues()[0];
  Object.keys(updates).forEach(function (field) {
    const column = headers.indexOf(field);
    if (column >= 0) row[column] = updates[field];
  });
  range.setValues([row]);
  afterSheetWrite_(sheetName, updates);
}

function delete_(sheetName, idField, id) {
  const sheet = getSheet_(sheetName);
  if (sheetTable_(sheetName).values.length <= 1) return;

  const location = locateRow_(sheetName, idField, id);
  if (location.idIndex < 0 || location.rowNumber < 0) return;

  sheet.deleteRow(location.rowNumber);
  afterSheetWrite_(sheetName, null);
}

/** Highest numeric ID + 1, always read from the live sheet. */
function liveNextId_(sheetName, idField) {
  const sheet = getSheet_(sheetName);
  const lastColumn = sheet.getLastColumn();
  const lastRow = sheet.getLastRow();
  if (lastColumn < 1 || lastRow < 2) return 1;

  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  const idIndex = headers.indexOf(idField);
  if (idIndex < 0) return 1;

  const ids = sheet.getRange(2, idIndex + 1, lastRow - 1, 1).getValues();
  let max = 0;
  ids.forEach(function (cell) {
    const number = Number(cell[0]);
    if (!isNaN(number) && number > max) max = number;
  });
  return max + 1;
}

function nextIdUnlocked_(sheetName, idField) {
  return liveNextId_(sheetName, idField);
}

function nextId_(sheetName, idField) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    return liveNextId_(sheetName, idField);
  } finally {
    lock.releaseLock();
  }
}

function ensureSheet_(spreadsheet, name, headers) {
  let sheet = spreadsheet.getSheetByName(name);
  if (!sheet) sheet = spreadsheet.insertSheet(name);

  if (sheet.getLastRow() === 0 || sheet.getLastColumn() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  } else {
    const existingWidth = sheet.getLastColumn();
    const current = sheet.getRange(1, 1, 1, existingWidth).getValues()[0]
      .map(function (value) { return String(value || '').trim(); });

    const missing = headers.filter(function (header) {
      return current.indexOf(header) === -1;
    });
    if (missing.length) {
      sheet.getRange(1, existingWidth + 1, 1, missing.length).setValues([missing]);
    }
  }

  if (sheet.getFrozenRows() !== 1) sheet.setFrozenRows(1);
  REQUEST_STATE_.sheets[name] = sheet;
  invalidateSheetCache_(name);
  return sheet;
}

function ensurePortfolioColumns_() {
  const sheet = getSheet_('Portfolio');
  const required = DB.Portfolio;
  const lastColumn = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0].map(function (h) {
    return String(h || '').trim();
  });
  const missing = required.filter(function (name) { return headers.indexOf(name) < 0; });
  if (missing.length) {
    sheet.getRange(1, headers.length + 1, 1, missing.length).setValues([missing]);
    invalidateSheetCache_('Portfolio');
  }
}

// ---------------------------------------------------------------------------
// Authentication: same checks, fewer writes
// ---------------------------------------------------------------------------

function requireAuth_(token) {
  if (!token) throw apiError_(401, 'Authentication token is required.');

  const session = find_('Sessions', 'token', token);
  if (!session || String(session.status) !== 'active') {
    throw apiError_(401, 'Invalid session.');
  }

  if (parseIstDate_(session.expiresAt).getTime() <= Date.now()) {
    update_('Sessions', 'sessionId', Number(session.sessionId), {
      status: 'expired',
      lastUsedAt: now_()
    });
    throw apiError_(401, 'Session expired.');
  }

  const lastUsed = parseIstDate_(session.lastUsedAt).getTime();
  if (!lastUsed || Date.now() - lastUsed >= SESSION_TOUCH_MINUTES_ * 60 * 1000) {
    update_('Sessions', 'sessionId', Number(session.sessionId), {
      lastUsedAt: now_()
    });
  }

  const type = String(session.accountType);
  const id = Number(session.accountId);
  const account = account_(type, id);

  if (!account || String(account.status) !== 'active') {
    throw apiError_(403, 'Account is not active.');
  }

  return {
    accountType: type,
    accountId: id,
    account: account,
    session: session
  };
}

// ---------------------------------------------------------------------------
// Lock-protected flows: always read live data after taking the lock
// ---------------------------------------------------------------------------

function syncAcceptedDonationRewards_(userId) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    invalidateSheetCache_('Donations');
    invalidateSheetCache_('Rewards');
    var donations = getRows_('Donations').filter(function (row) {
      return Number(row.userId) === Number(userId) &&
        ['accepted', 'approved', 'completed'].indexOf(String(row.status || '').trim().toLowerCase()) !== -1;
    });
    var rewards = getRows_('Rewards');
    donations.forEach(function (donation) {
      var id = Number(donation.donationId);
      var points = Number(donation.rewardPoints || 0);
      var updates = {};
      if (!(points > 0)) {
        points = Number(CONFIG.DONATION_REWARD_POINTS) || 50;
        updates.rewardPoints = points;
      }
      var alreadyCredited = rewards.some(function (reward) {
        return Number(reward.userId) === Number(userId) &&
          String(reward.referenceType || '').trim().toLowerCase() === 'donation' &&
          Number(reward.referenceId) === id &&
          String(reward.reason || '').trim().toLowerCase().indexOf('accepted donation reward') === 0;
      });
      if (!alreadyCredited) {
        addReward_(userId, points, 'Accepted donation reward', 'donation', id);
      }
      if (String(donation.rewardCredited).toLowerCase() !== 'true') {
        updates.rewardCredited = true;
      }
      // Only write when something actually changed.
      if (Object.keys(updates).length) {
        updates.updatedAt = now_();
        update_('Donations', 'donationId', id, updates);
      }
    });
  } finally {
    lock.releaseLock();
  }
}

function addNotificationOnce_(userId, userType, title, message, type, referenceId) {
  const id = Number(userId);
  const normalizedType = String(userType || 'user').toLowerCase() === 'artist' ? 'artist' : 'user';
  const normalizedNotificationType = String(type || 'general');
  const reference = Number(referenceId || 0);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    invalidateSheetCache_('Notifications');
    const exists = getRows_('Notifications').some(function (row) {
      return Number(row.userId) === id &&
        String(row.userType || 'user').toLowerCase() === normalizedType &&
        String(row.type || '') === normalizedNotificationType &&
        Number(row.referenceId || 0) === reference;
    });
    if (exists) return false;
    return addNotification_(id, title, message, normalizedNotificationType, reference, normalizedType, true);
  } finally {
    lock.releaseLock();
  }
}

function claimRewardVoucher_(token, body) {
  var auth = requireAuth_(token);
  syncAcceptedDonationRewards_(auth.accountId);
  var voucherId = String(body.voucherId || '').trim();
  if (!voucherId) throw apiError_(400, 'Choose a voucher to claim.');

  var voucher = getRows_('RewardVouchers').filter(function (row) {
    return String(row.voucherId) === voucherId && String(row.status || 'active').toLowerCase() === 'active';
  })[0];
  if (!voucher) throw apiError_(404, 'This voucher is not available.');

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    invalidateSheetCache_('Rewards');
    var rewardRows = getRows_('Rewards').filter(function (row) {
      return Number(row.userId) === auth.accountId;
    });
    var balance = rewardRows.reduce(function (sum, row) { return sum + Number(row.points || 0); }, 0);
    var cost = Number(voucher.pointsCost || 0);
    if (cost <= 0) throw apiError_(400, 'Voucher points cost must be greater than zero.');
    if (balance < cost) throw apiError_(400, 'Not enough Eco Points to claim this voucher.');

    var claimId = nextId_('VoucherClaims', 'claimId');
    var claimCode = 'ECO-' + Utilities.getUuid().replace(/-/g, '').substring(0, 10).toUpperCase();
    var stamp = now_();
    append_('VoucherClaims', {
      claimId: claimId,
      userId: auth.accountId,
      voucherId: voucherId,
      voucherTitle: String(voucher.title || 'EcoLoop Voucher'),
      pointsCost: cost,
      claimCode: claimCode,
      status: 'claimed',
      createdAt: stamp,
      updatedAt: stamp
    });
    addReward_(auth.accountId, -cost, 'Redeemed: ' + String(voucher.title || 'EcoLoop Voucher'), 'voucher', claimId);
    addNotification_(
      auth.accountId, 'Voucher claimed successfully',
      'Your voucher "' + String(voucher.title || 'EcoLoop Voucher') + '" has been claimed successfully.' +
        '\n\nYour voucher claim code: ' + claimCode,
      'voucher', claimId, auth.accountType, true
    );
    return {
      success: true,
      message: 'Voucher claimed successfully.',
      claim: voucherClaimPublic_(find_('VoucherClaims', 'claimId', claimId)),
      totalPoints: balance - cost
    };
  } finally {
    lock.releaseLock();
  }
}

// ---------------------------------------------------------------------------
// GET /products short-lived cache
// ---------------------------------------------------------------------------

function productsCacheVersion_() {
  const cache = CacheService.getScriptCache();
  let version = null;
  try { version = cache.get('products_listing_version'); } catch (ignored) {}
  if (!version) {
    version = Utilities.getUuid();
    try { cache.put('products_listing_version', version, 21600); } catch (ignored) {}
  }
  return version;
}

function bumpProductsCacheVersion_() {
  try {
    CacheService.getScriptCache().put('products_listing_version', Utilities.getUuid(), 21600);
  } catch (ignored) {}
}

function products_(q) {
  const query = q || {};
  const keyParts = {
    categoryId: query.categoryId || '',
    sellerType: query.sellerType || '',
    listingType: query.listingType || '',
    search: query.search || ''
  };
  let cacheKey = '';
  try {
    const raw = productsCacheVersion_() + '|' + JSON.stringify(keyParts);
    const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, raw, Utilities.Charset.UTF_8);
    cacheKey = 'products_listing_' + Utilities.base64EncodeWebSafe(digest);
    const cached = CacheService.getScriptCache().get(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch (ignored) {
    cacheKey = '';
  }

  const result = productsUncached_(query);

  if (cacheKey) {
    try {
      CacheService.getScriptCache().put(cacheKey, JSON.stringify(result), PRODUCTS_CACHE_SECONDS_);
    } catch (ignored) {
      // Larger than the 100 KB cache limit: simply serve uncached.
    }
  }
  return result;
}

/** Original products_ implementation from Code.gs (unchanged). */
function productsUncached_(q) {
  const allProducts = getRows_('Products');
  const categories = getRows_('Categories');
  const users = getRows_('Users');
  const artists = getRows_('Artists');
  const reviews = getRows_('Reviews');
  const portfolio = getRows_('Portfolio');
  const followers = getRows_('Followers');

  let rows = allProducts.filter(function (row) {
    return String(row.status || '').trim().toLowerCase() === 'published' &&
      Number(row.availableQuantity || 0) > 0;
  });

  if (q && q.categoryId) {
    rows = rows.filter(function (row) {
      return Number(row.categoryId) === Number(q.categoryId);
    });
  }
  if (q && q.sellerType) {
    rows = rows.filter(function (row) {
      return String(row.sellerType || 'user').toLowerCase() === String(q.sellerType).toLowerCase();
    });
  }
  if (q && q.listingType) {
    rows = rows.filter(function (row) {
      return String(row.listingType || '').toLowerCase() === String(q.listingType).toLowerCase();
    });
  }
  if (q && q.search) {
    const search = String(q.search).toLowerCase();
    rows = rows.filter(function (row) {
      return String(row.title || '').toLowerCase().includes(search) ||
        String(row.description || '').toLowerCase().includes(search);
    });
  }

  rows.sort(function (a, b) {
    return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
  });

  const context = {
    products: allProducts,
    categories: categories,
    users: users,
    artists: artists,
    reviews: reviews,
    portfolio: portfolio,
    followers: followers
  };
  return rows.map(function (row) {
    return productPublic_(row, context);
  });
}


// ===========================================================================
// VERSION 2 FIXES
// Every fix below runs as a small check before or after the original Code.gs
// function, so the original business logic stays exactly as it was.
// ===========================================================================

// Unpaid online (Razorpay) checkouts release their reserved stock after this.
var RESERVATION_MINUTES_ = 60;

var PRODUCT_STATUSES_ = ['draft', 'published', 'out_of_stock', 'sold', 'archived'];

var ORDER_PROGRESSION_ = ['new_order', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];

// Replaces the version 1 doPost above (the later definition wins).
function doPost(e) {
  resetRequestCache_();
  try {
    const params = e && e.parameter ? e.parameter : {};
    let body = {};
    if (e && e.postData && e.postData.contents) {
      try {
        body = JSON.parse(e.postData.contents);
      } catch (_) {
        body = {};
      }
    }
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return processRequest_(e, 'POST');
    }

    const method = String(body._method || params._method || 'POST').toUpperCase();
    const path = normalizePath_(params.path || params.route || (e && e.pathInfo) || '/');
    const token = String(body.token || params.token || '');

    const changed = preflightRequest_(method, path, token, body);

    // Online checkout: create the orders and the Razorpay order in ONE
    // request, saving the app a second ~2 second round trip.
    if (method === 'POST' && path === '/orders/batch' &&
        String(body.paymentMethod || '').toLowerCase() === 'razorpay') {
      return response_(ordersBatchWithRazorpay_(token, body));
    }

    const event = changed ? eventWithBody_(e, params, body) : e;
    const output = processRequest_(event, 'POST');

    if (method === 'POST' && path === '/payments/razorpay/verify') {
      try {
        reReserveAfterLatePayment_(body);
      } catch (reserveError) {
        console.error('Late payment stock re-reservation failed: ' + reserveError);
      }
    }
    return output;
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    return errorResponse_(error.message || String(error), error.code || 500);
  }
}

/**
 * Same as POST /orders/batch, plus the Razorpay order the app would request
 * next (POST /payments/razorpay/create-order) under "razorpay". If preparing
 * Razorpay fails, the orders are still returned without it and the app falls
 * back to the separate call, exactly as before.
 */
function ordersBatchWithRazorpay_(token, body) {
  const result = createOrdersBatch_(token, body);
  if (!result || typeof result !== 'object') return result;
  try {
    const paymentIds = (Array.isArray(result.payments) ? result.payments : [])
      .map(function (payment) { return Number(payment && (payment.paymentId || payment.id)); })
      .filter(function (id) { return Number.isInteger(id) && id > 0; });
    if (!paymentIds.length) return result;
    const gateway = createRazorpayOrder_(token, { paymentIds: paymentIds });
    const out = {};
    Object.keys(result).forEach(function (key) { out[key] = result[key]; });
    out.razorpay = gateway;
    return out;
  } catch (error) {
    console.error('Razorpay order could not be prepared with the batch: ' + error);
    return result;
  }
}

function eventWithBody_(e, params, body) {
  const contents = JSON.stringify(body);
  return {
    parameter: params,
    parameters: e && e.parameters ? e.parameters : {},
    pathInfo: e && e.pathInfo,
    contextPath: e && e.contextPath,
    queryString: e && e.queryString,
    contentLength: contents.length,
    postData: {
      contents: contents,
      length: contents.length,
      type: 'application/json',
      name: 'postData'
    }
  };
}

/** Returns true when it changed the request body. Throws apiError_ to reject. */
function preflightRequest_(method, path, token, body) {
  if (method === 'POST' && (path === '/orders/batch' || path === '/orders')) {
    try {
      maybeReleaseExpiredReservations_();
    } catch (cleanupError) {
      console.error('Reservation cleanup before checkout failed: ' + cleanupError);
    }
    return false;
  }

  if (method === 'POST' && path === '/products') {
    validateProductBody_(body, null);
    return true;
  }

  let match = path.match(/^\/products\/(\d+)$/);
  if (method === 'PUT' && match) {
    validateProductBody_(body, Number(match[1]));
    return true;
  }

  match = path.match(/^\/artist\/orders\/(\d+)\/status$/);
  if (method === 'POST' && match) {
    checkArtistOrderTransition_(token, Number(match[1]), body);
    return false;
  }

  return false;
}

// ---------------------------------------------------------------------------
// Product validation (create and edit)
// ---------------------------------------------------------------------------

function validateProductBody_(body, productId) {
  const creating = productId === null || productId === undefined;

  // The artist edit screen sends existingImageUrls; Code.gs reads imageUrls.
  if (!creating && body.imageUrls === undefined && Array.isArray(body.existingImageUrls)) {
    body.imageUrls = body.existingImageUrls;
  }

  if (body.status !== undefined && body.status !== null && String(body.status).trim() !== '') {
    const status = String(body.status).trim().toLowerCase();
    if (PRODUCT_STATUSES_.indexOf(status) === -1) {
      throw apiError_(400, 'Invalid product status.');
    }
    body.status = status;
  }

  if (body.price !== undefined) {
    const price = Number(body.price);
    if (body.price === null || String(body.price).trim() === '' || !isFinite(price) || price < 0) {
      throw apiError_(400, 'Price must be a valid amount of 0 or more.');
    }
  }

  if (body.quantity !== undefined) {
    const quantity = Number(body.quantity);
    const minimum = creating ? 1 : 0;
    if (body.quantity === null || String(body.quantity).trim() === '' ||
        !Number.isInteger(quantity) || quantity < minimum) {
      throw apiError_(400, 'Quantity must be a whole number of at least ' + minimum + '.');
    }
  }

  if (!creating && body.availableQuantity !== undefined) {
    const available = Number(body.availableQuantity);
    if (body.availableQuantity === null || String(body.availableQuantity).trim() === '' ||
        !Number.isInteger(available) || available < 0) {
      throw apiError_(400, 'Available stock must be a whole number of 0 or more.');
    }
  }

  if (!creating && body.listingType !== undefined) {
    const listingType = String(body.listingType || '').toLowerCase();
    if (listingType !== 'c2c' && listingType !== 'b2c') {
      throw apiError_(400, 'listingType must be c2c or b2c.');
    }
  }

  if (body.condition !== undefined && String(body.condition === null ? '' : body.condition).trim() === '') {
    throw apiError_(400, 'Condition is required.');
  }

  // Create already checks the category. On edit, check it only when it changes,
  // so a product in a category that was later hidden can still be edited.
  if (!creating && body.categoryId !== undefined) {
    const row = find_('Products', 'productId', productId);
    if (row && Number(body.categoryId) !== Number(row.categoryId)) {
      const category = find_('Categories', 'categoryId', Number(body.categoryId));
      if (!category || String(category.status) !== 'active') {
        throw apiError_(400, 'Invalid category.');
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Artist order status: forward-only, same rule as the user selling screen
// ---------------------------------------------------------------------------

function normalizeOrderStatus_(value) {
  return String(value || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
}

function checkArtistOrderTransition_(token, id, body) {
  const auth = requireArtist_(token);
  const row = find_('Orders', 'orderId', id);
  // Missing, foreign or final orders: let the original function answer.
  if (!row || Number(row.sellerId) !== Number(auth.accountId) ||
      String(row.sellerType || '').toLowerCase() !== 'artist') {
    return;
  }
  let current = normalizeOrderStatus_(row.status);
  if (current === 'pending') current = 'new_order';
  if (current === 'delivered' || current === 'cancelled') return;

  const next = normalizeOrderStatus_(body && body.status);
  if (next === 'cancelled') {
    if (current === 'shipped' || current === 'out_for_delivery') {
      throw apiError_(400, 'A shipped order cannot be cancelled from the seller screen.');
    }
    return;
  }
  const nextIndex = ORDER_PROGRESSION_.indexOf(next);
  if (nextIndex === -1) return;
  if (nextIndex <= ORDER_PROGRESSION_.indexOf(current)) {
    throw apiError_(400, 'Order status cannot move backwards.');
  }
}

// ---------------------------------------------------------------------------
// Abandoned Razorpay checkouts: release reserved stock after 60 minutes
// ---------------------------------------------------------------------------

/** Run once from the Apps Script editor to check every 15 minutes. */
function installReservationCleanupTrigger() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'releaseExpiredRazorpayReservations') {
      ScriptApp.deleteTrigger(trigger);
    }
  });
  ScriptApp.newTrigger('releaseExpiredRazorpayReservations')
    .timeBased()
    .everyMinutes(15)
    .create();
  return 'Reservation cleanup trigger installed (every 15 minutes).';
}

/** Time-driven trigger entry point. */
function releaseExpiredRazorpayReservations() {
  resetRequestCache_();
  const result = releaseExpiredRazorpayReservations_(20000);
  console.log('Reservation cleanup: ' + JSON.stringify(result));
  return result;
}

/** Cheap inline check before checkout, at most once every 5 minutes. */
function maybeReleaseExpiredReservations_() {
  const cache = CacheService.getScriptCache();
  if (cache.get('ecoloop_reservation_cleanup')) return;
  cache.put('ecoloop_reservation_cleanup', '1', 300);
  releaseExpiredRazorpayReservations_(1000);
}

function isTrue_(value) {
  return String(value).toLowerCase() === 'true' || String(value) === '1';
}

function releaseExpiredRazorpayReservations_(lockWaitMs) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(lockWaitMs || 1000)) return { released: 0, skipped: 'busy' };

  let released = 0;
  try {
    // Another request may have changed these sheets; read them fresh.
    invalidateAllSheetCaches_();
    const cutoff = Date.now() - RESERVATION_MINUTES_ * 60 * 1000;

    const paymentsByOrder = {};
    getRows_('Payments').forEach(function (payment) {
      const key = String(Number(payment.orderId));
      (paymentsByOrder[key] = paymentsByOrder[key] || []).push(payment);
    });

    const candidates = getRows_('Orders').filter(function (order) {
      const createdAt = parseIstDate_(order.createdAt).getTime();
      return normalizeOrderStatus_(order.status) === 'pending' &&
        String(order.paymentStatus || '').toLowerCase() === 'pending' &&
        isTrue_(order.stockReserved) &&
        createdAt > 0 && createdAt < cutoff;
    });
    if (!candidates.length) return { released: 0 };

    const gatewayUnpaid = {};
    candidates.forEach(function (order) {
      const payments = paymentsByOrder[String(Number(order.orderId))] || [];
      if (!payments.length) return;
      const allPendingRazorpay = payments.every(function (payment) {
        return String(payment.method || '').toLowerCase() === 'razorpay' &&
          String(payment.status || '').toLowerCase() === 'pending';
      });
      if (!allPendingRazorpay) return;

      // Never release an order Razorpay may have taken money for.
      let safe = true;
      payments.forEach(function (payment) {
        const gatewayOrderId = String(payment.gatewayOrderId || '').trim();
        if (!safe || !gatewayOrderId) return;
        if (gatewayUnpaid[gatewayOrderId] === undefined) {
          gatewayUnpaid[gatewayOrderId] = razorpayOrderIsUnpaid_(gatewayOrderId);
        }
        if (!gatewayUnpaid[gatewayOrderId]) safe = false;
      });
      if (!safe) return;

      const timestamp = now_();
      update_('Orders', 'orderId', Number(order.orderId), {
        status: 'cancelled',
        paymentStatus: 'unpaid',
        stockReserved: false,
        updatedAt: timestamp
      });
      releaseReservedStock_(order);
      payments.forEach(function (payment) {
        update_('Payments', 'paymentId', Number(payment.paymentId), { status: 'cancelled' });
      });
      released++;
    });
  } finally {
    lock.releaseLock();
  }
  return { released: released };
}

/** True only when Razorpay confirms no payment on this order can still succeed. */
function razorpayOrderIsUnpaid_(gatewayOrderId) {
  try {
    const result = razorpayRequest_('get', 'orders/' + encodeURIComponent(gatewayOrderId) + '/payments');
    const items = result && Array.isArray(result.items) ? result.items : [];
    return items.every(function (item) {
      return String(item && item.status || '').toLowerCase() === 'failed';
    });
  } catch (error) {
    console.error('Razorpay status check failed for ' + gatewayOrderId + ': ' + error);
    return false;
  }
}

/** Like restoreStock_, but never republishes a draft or archived product. */
function releaseReservedStock_(order) {
  const product = find_('Products', 'productId', Number(order.productId));
  if (!product) return;
  const available = Number(product.availableQuantity || 0) + Number(order.quantity || 0);
  const status = String(product.status || '').toLowerCase();
  update_('Products', 'productId', Number(order.productId), {
    availableQuantity: available,
    status: status === 'out_of_stock' && available > 0 ? 'published' : product.status,
    updatedAt: now_()
  });
}

/**
 * If a buyer completes a Razorpay payment after the cleanup released the
 * order, verification still confirms it. Reserve the stock again so the
 * product count stays right.
 */
function reReserveAfterLatePayment_(body) {
  const paymentId = Number(body && body.paymentId);
  if (!Number.isInteger(paymentId) || paymentId <= 0) return;
  invalidateAllSheetCaches_();
  const anchor = find_('Payments', 'paymentId', paymentId);
  const gatewayOrderId = String(anchor && anchor.gatewayOrderId || '');
  if (!anchor || !gatewayOrderId || String(anchor.status || '').toLowerCase() !== 'paid') return;

  getRows_('Payments').filter(function (payment) {
    return String(payment.gatewayOrderId || '') === gatewayOrderId;
  }).forEach(function (payment) {
    const order = find_('Orders', 'orderId', Number(payment.orderId));
    if (!order || isTrue_(order.stockReserved)) return;
    if (String(order.paymentStatus || '').toLowerCase() !== 'paid') return;
    reduceStock_(order);
    update_('Orders', 'orderId', Number(order.orderId), { stockReserved: true });
  });
}

// ---------------------------------------------------------------------------
// AI support chat: faster and more accurate (overrides aiChat_ in Code.gs)
// The request, response shape, cooldown, error codes and saved history all
// match the original. What changes:
//   - thinking is turned down, which is the main source of Gemini delay
//   - a missing or retired model falls back to a working one automatically
//   - answers are not cut off by a too-small output limit
//   - the system prompt states EcoLoop's real fees, coupons and rules
//   - saving the turn no longer waits for the script lock
// ---------------------------------------------------------------------------

var AI_DEFAULT_MODEL_ = 'gemini-3.5-flash-lite';
var AI_FALLBACK_MODEL_ = 'gemini-flash-lite-latest';

function aiChat_(token, body) {
  const auth = requireAuth_(token);
  body = body || {};

  const message = String(body.message == null ? '' : body.message).trim();
  if (!message) throw apiError_(400, 'Please enter a message.');
  if (message.length > 1200) throw apiError_(400, 'Message must be 1200 characters or fewer.');

  const cache = CacheService.getScriptCache();
  const cooldownKey = 'ecoloop_ai_chat_' + auth.accountType + '_' + auth.accountId;
  if (cache.get(cooldownKey)) {
    throw apiError_(429, 'Please wait a moment before sending another message.');
  }
  cache.put(cooldownKey, '1', 3);

  const properties = PropertiesService.getScriptProperties();
  const apiKey = String(properties.getProperty('GEMINI_API_KEY') || '').trim();
  if (!apiKey) {
    console.error('EcoLoop AI configuration error: API key is missing.');
    throw apiError_(503, 'AI support is not configured. Please contact EcoLoop support.');
  }

  const payloadBase = {
    systemInstruction: { parts: [{ text: aiSystemInstruction_(auth) }] },
    contents: aiHistory_(body.history, message),
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 512
    }
  };

  const configuredModel = String(properties.getProperty('GEMINI_MODEL') || AI_DEFAULT_MODEL_).trim();
  // A model that returned 404 recently is skipped for 6 hours.
  const model = cache.get('ecoloop_ai_model_missing_' + configuredModel)
    ? AI_FALLBACK_MODEL_
    : configuredModel;

  const startedAt = Date.now();
  let attempt = aiGenerate_(apiKey, model, payloadBase, cache);
  let usedModel = model;

  if (attempt.status === 404 && model !== AI_FALLBACK_MODEL_) {
    cache.put('ecoloop_ai_model_missing_' + configuredModel, '1', 21600);
    console.warn('EcoLoop AI model ' + model + ' unavailable; using ' + AI_FALLBACK_MODEL_);
    usedModel = AI_FALLBACK_MODEL_;
    attempt = aiGenerate_(apiKey, usedModel, payloadBase, cache);
  }

  const providerMs = Date.now() - startedAt;
  const status = attempt.status;
  const result = attempt.result;

  console.log('EcoLoop AI provider result: ' + JSON.stringify({
    model: usedModel, httpStatus: status, providerMs: providerMs,
    thinking: attempt.thinking, retried: attempt.retried
  }));

  if (status < 200 || status >= 300) {
    const providerError = result && result.error && typeof result.error === 'object' ? result.error : {};
    console.error('EcoLoop AI Gemini diagnostic: ' + JSON.stringify({
      httpStatus: status,
      providerStatus: String(providerError.status || 'UNKNOWN').slice(0, 100),
      providerMessage: String(providerError.message || 'No provider message supplied')
        .replace(/[\r\n]+/g, ' ').slice(0, 400),
      model: usedModel,
      providerMs: providerMs
    }));
    if (status === 400) throw apiError_(502, 'The AI provider rejected the request. Please try again.');
    if (status === 401) throw apiError_(503, 'AI support authentication failed. Please contact EcoLoop support.');
    if (status === 403) throw apiError_(503, 'AI provider access is unavailable. Check the API key project, API access and billing or quota eligibility.');
    if (status === 404) throw apiError_(503, 'The configured AI model is unavailable. Please check the model configuration.');
    if (status === 429) throw apiError_(429, 'AI usage limit reached. Please try again later.');
    if (status === 500 || status === 502 || status === 503) throw apiError_(502, 'The AI provider is temporarily unavailable. Please try again.');
    throw apiError_(502, 'AI support is temporarily unavailable. Please try again.');
  }

  const candidate = result && Array.isArray(result.candidates) && result.candidates.length
    ? result.candidates[0]
    : null;
  const parts = candidate && candidate.content && Array.isArray(candidate.content.parts)
    ? candidate.content.parts
    : [];
  // Skip "thought" parts; join only the visible answer text.
  let reply = parts.map(function (part) {
    return part && !part.thought && typeof part.text === 'string' ? part.text : '';
  }).join('').trim();

  const finishReason = candidate ? String(candidate.finishReason || 'UNKNOWN') : 'NO_CANDIDATE';
  if (reply && finishReason === 'MAX_TOKENS') {
    // Keep the complete sentences rather than ending mid-word.
    const lastStop = Math.max(reply.lastIndexOf('. '), reply.lastIndexOf('.\n'), reply.lastIndexOf('\n'));
    if (lastStop > reply.length * 0.5) reply = reply.slice(0, lastStop + 1).trim();
  }

  if (!reply) {
    console.warn('EcoLoop AI returned no text: ' + JSON.stringify({
      model: usedModel, providerMs: providerMs, finishReason: finishReason,
      promptFeedback: result && result.promptFeedback
        ? JSON.stringify(result.promptFeedback).slice(0, 300)
        : 'NONE'
    }));
    if (finishReason === 'SAFETY' || (result && result.promptFeedback && result.promptFeedback.blockReason)) {
      throw apiError_(400, 'I can only help with EcoLoop questions. Please rephrase your message.');
    }
    throw apiError_(502, 'AI support could not generate a reply. Please try again.');
  }

  try {
    saveAiChatTurn_(auth, message, reply);
  } catch (saveError) {
    // The answer is ready; a history write problem must not hide it.
    console.error('EcoLoop AI history save failed: ' + saveError);
  }

  return { reply: reply, model: usedModel };
}

/** One Gemini call; retries once without thinkingConfig if the model rejects it. */
function aiGenerate_(apiKey, model, payloadBase, cache) {
  const noThinkingKey = 'ecoloop_ai_nothinking_' + model;
  const thinkingConfig = cache.get(noThinkingKey) ? null : aiThinkingConfig_(model);

  let attempt = aiFetch_(apiKey, model, aiPayload_(payloadBase, thinkingConfig));
  attempt.thinking = thinkingConfig ? JSON.stringify(thinkingConfig) : 'default';
  attempt.retried = false;

  if (attempt.status === 400 && thinkingConfig) {
    cache.put(noThinkingKey, '1', 21600);
    const retry = aiFetch_(apiKey, model, aiPayload_(payloadBase, null));
    retry.thinking = 'default';
    retry.retried = true;
    attempt = retry;
  }
  return attempt;
}

function aiPayload_(payloadBase, thinkingConfig) {
  const generationConfig = {};
  Object.keys(payloadBase.generationConfig).forEach(function (key) {
    generationConfig[key] = payloadBase.generationConfig[key];
  });
  if (thinkingConfig) generationConfig.thinkingConfig = thinkingConfig;
  return {
    systemInstruction: payloadBase.systemInstruction,
    contents: payloadBase.contents,
    generationConfig: generationConfig
  };
}

/** Lowest thinking setting each model family accepts. */
function aiThinkingConfig_(model) {
  const name = String(model || '').toLowerCase();
  if (/gemini-[3-9]/.test(name)) {
    return { thinkingLevel: name.indexOf('pro') !== -1 ? 'low' : 'minimal' };
  }
  if (name.indexOf('gemini-2.5') !== -1 && name.indexOf('pro') === -1) {
    return { thinkingBudget: 0 };
  }
  return null;
}

function aiFetch_(apiKey, model, payload) {
  const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/' +
    encodeURIComponent(model) + ':generateContent';
  let response;
  try {
    response = UrlFetchApp.fetch(endpoint, {
      method: 'post',
      contentType: 'application/json',
      headers: { 'x-goog-api-key': apiKey },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    });
  } catch (err) {
    console.error('EcoLoop AI fetch exception: ' + String(err && err.message ? err.message : err)
      .replace(/[\r\n]+/g, ' ').slice(0, 400));
    throw apiError_(502, 'AI support could not connect to the AI provider. Please try again.');
  }
  const status = response.getResponseCode();
  const text = response.getContentText() || '';
  let result;
  try {
    result = JSON.parse(text);
  } catch (err) {
    console.error('EcoLoop AI returned invalid JSON: ' + JSON.stringify({
      httpStatus: status, model: model, responsePreview: text.replace(/[\r\n]+/g, ' ').slice(0, 250)
    }));
    throw apiError_(502, 'AI support returned an invalid response. Please try again.');
  }
  return { status: status, result: result };
}

/** Same history rules as the original: last 6 turns, alternating, user first. */
function aiHistory_(incoming, message) {
  const history = [];
  (Array.isArray(incoming) ? incoming : []).slice(-6).forEach(function (item) {
    if (!item || typeof item.text !== 'string') return;
    const text = item.text.trim();
    const originalRole = String(item.role || '').toLowerCase();
    if (!text) return;
    if (originalRole !== 'user' && originalRole !== 'assistant' && originalRole !== 'model') return;
    const role = originalRole === 'assistant' ? 'model' : originalRole;
    const entry = { role: role, parts: [{ text: text.slice(0, 1000) }] };
    if (history.length > 0 && history[history.length - 1].role === role) {
      history[history.length - 1] = entry;
    } else {
      history.push(entry);
    }
  });
  while (history.length > 0 && history[0].role !== 'user') history.shift();
  if (history.length > 0 && history[history.length - 1].role === 'user') history.pop();
  history.push({ role: 'user', parts: [{ text: message }] });
  return history;
}

function aiSystemInstruction_(auth) {
  const accountType = String(auth && auth.accountType || '').toLowerCase() === 'artist'
    ? 'an Artist/ReMaker account'
    : 'a User account';
  return [
    'You are EcoLoop AI Support, a friendly, concise assistant for EcoLoop, a sustainability marketplace ("Small Actions. Big Impact.") where people buy, sell, donate and upcycle used items.',
    'The person chatting is signed in with ' + accountType + '. Give the steps for that account type unless they ask about the other one.',
    '',
    'ACCOUNT TYPES',
    '- Users: browse and buy, list their own items for sale, wishlist, cart, orders, donations, follow ReMakers, request custom services, reviews, Eco Points rewards, Eco Impact, notifications.',
    '- Artists/ReMakers: also buy; publish and manage products, portfolio, incoming orders and earnings, followers, reviews, and send offers on custom service requests.',
    '',
    'CHECKOUT AND FEES (exact rules)',
    '- Platform fee: 4% of each item line. GST: 18% of that platform fee.',
    '- Delivery is charged once per seller. Standard: Rs 40 same city, Rs 59 different city. Express: Rs 69 same city, Rs 99 different city. Free when every item from that seller is marked Free Delivery.',
    '- Coupons: RECYCLE20 = Rs 20 off on a subtotal of Rs 499 or more; LOOP50 = Rs 50 off from Rs 999; ECO100 = Rs 100 off from Rs 1,599.',
    '- Payment: Cash on Delivery, or online through Razorpay (UPI, cards, net banking, wallets). An online payment counts only after EcoLoop verifies it with Razorpay on the server. COD is marked paid when the order is delivered.',
    '- Stock is reserved when an order is placed. An online checkout that is not paid within 60 minutes is cancelled and the stock is released.',
    '',
    'ORDERS',
    '- Status flow: Pending, Confirmed, Packed, Shipped, Out for delivery, Delivered. Sellers can only move an order forward.',
    '- Buyers can cancel while the order is Pending, Confirmed or Packed, from the order details screen. After Shipped it cannot be cancelled.',
    '- Reviews: after an order is delivered and paid, one review per product or seller.',
    '',
    'REWARDS AND ECO IMPACT',
    '- Eco Points: +10 when the buyer confirms delivery of a purchase, +5 for a verified online payment, +5 per review, +2 for following a ReMaker, +50 when a donation is accepted. The Free Pickup voucher costs 500 points.',
    '- Eco Impact estimates: each reused item about 2.5 kg CO2 and 1.5 kg waste saved; each accepted donation about 3 kg CO2 and 2 kg waste.',
    '',
    'DONATIONS',
    '- Users submit a donation request with photos and can track it in donation history. Pickup and the +50 points happen only after it is accepted.',
    '',
    'CUSTOM SERVICES',
    '- A User describes the project (at least 10 characters) with a budget. ReMakers send offers. The User accepts one offer, the work goes In progress, and the User marks it done when finished.',
    '',
    'LOGIN',
    '- Users sign in with email and password or Google, and can reset a password with an email code. Artists sign in with an email verification code (OTP) or Google.',
    '- Never ask for passwords, OTPs, tokens or card/UPI details.',
    '',
    'HOW TO ANSWER',
    '- Reply in simple, friendly English (or the language the person writes in). Usually 2-5 sentences; use short numbered steps for how-to questions.',
    '- You cannot see live accounts, orders, payments, stock, points or notifications. Never invent prices, availability, delivery dates, balances or order status. For account-specific questions, point to the right screen in the app or to support.',
    '- If something is not covered above, say you are not sure and suggest contacting support. Do not guess policies.',
    '- Stay on EcoLoop, recycling, reuse and sustainability topics.',
    '- Support email: ecoloopp2026@gmail.com'
  ].join('\n');
}

/** Saves the turn without waiting for the script lock (appendRow is atomic). */
function saveAiChatTurn_(auth, userMessage, assistantMessage) {
  let sheet;
  try {
    sheet = getSheet_('AI_Chat_History');
  } catch (_) {
    sheet = aiChatHistorySheet_(); // first use: creates the sheet
  }
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const timestamp = now_();
  [
    { role: 'user', message: String(userMessage).slice(0, 1200) },
    { role: 'assistant', message: String(assistantMessage).slice(0, 8000) }
  ].forEach(function (turn) {
    const item = {
      chatMessageId: randomToken_(),
      accountType: String(auth.accountType),
      accountId: Number(auth.accountId),
      role: turn.role,
      message: turn.message,
      createdAt: timestamp
    };
    sheet.appendRow(headers.map(function (header) {
      return item[header] !== undefined ? item[header] : '';
    }));
  });
  invalidateSheetCache_('AI_Chat_History');
}

// ---------------------------------------------------------------------------
// VERSION 4: custom service artist preference list
// ---------------------------------------------------------------------------

/**
 * Same ranking as before (same city, then same state, then name), but every
 * active artist is returned. Before, only the first 10 came back, so the app's
 * artist search could never find anyone outside them. The app still shows at
 * most 10 at a time.
 */
function customServiceArtists_(token) {
  const auth = requireUser_(token);
  const user = auth.account;
  const city = String(user.city || '').trim().toLowerCase();
  const state = String(user.state || '').trim().toLowerCase();
  const artists = getRows_('Artists').filter(function (a) {
    return String(a.status || 'active').toLowerCase() === 'active';
  }).map(function (a) {
    const sameCity = String(a.city || '').trim().toLowerCase() === city && city !== '';
    const sameState = String(a.state || '').trim().toLowerCase() === state && state !== '';
    return { artistId: Number(a.artistId), name: String(a.userName || ''), city: String(a.city || ''),
      state: String(a.state || ''), profilePhotoUrl: String(a.profilePhotoUrl || ''),
      skills: String(a.skills || ''), sameCity: sameCity, sameState: sameState };
  });
  artists.sort(function (a, b) {
    if (a.sameCity !== b.sameCity) return a.sameCity ? -1 : 1;
    if (a.sameState !== b.sameState) return a.sameState ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
  return { artists: artists, userCity: user.city || '', userState: user.state || '' };
}

// ---------------------------------------------------------------------------
// VERSION 5: faster photo uploads
// ---------------------------------------------------------------------------

/**
 * Same folders as before (ROOT_FOLDER / folderName, created when missing), but
 * the folder ID is remembered in Script Properties. Before, every upload
 * searched Drive by name twice, about 1-2 seconds each time, and a portfolio
 * item with before and after photos did that twice. If a remembered folder
 * was deleted or trashed, it is looked up by name again as before.
 */
function getFolder_(folderName) {
  REQUEST_STATE_.folders = REQUEST_STATE_.folders || {};
  if (REQUEST_STATE_.folders[folderName]) return REQUEST_STATE_.folders[folderName];

  const key = 'ecoloop_folder_id_' + CONFIG.ROOT_FOLDER + '/' + folderName;
  let props = null;
  try { props = PropertiesService.getScriptProperties(); } catch (ignored) {}

  let folder = null;
  const savedId = props ? props.getProperty(key) : null;
  if (savedId) {
    try {
      const saved = DriveApp.getFolderById(savedId);
      if (!saved.isTrashed()) folder = saved;
    } catch (ignored) {
      // Deleted or no longer accessible: fall back to the name lookup.
    }
  }

  if (!folder) {
    const roots = DriveApp.getFoldersByName(CONFIG.ROOT_FOLDER);
    const root = roots.hasNext() ? roots.next() : DriveApp.createFolder(CONFIG.ROOT_FOLDER);
    const children = root.getFoldersByName(folderName);
    folder = children.hasNext() ? children.next() : root.createFolder(folderName);
    if (props) {
      try { props.setProperty(key, folder.getId()); } catch (ignored) {}
    }
  }

  REQUEST_STATE_.folders[folderName] = folder;
  return folder;
}
