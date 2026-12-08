const SPREADSHEET_ID = '18onHeihwja0HhUXVM9OiBDbKElI45Gg54aqc9_kVcw4';

const CONFIG = {
  SESSION_DAYS: 36500, // 36,500 days = 100 years (Lifetime login)
  RESET_CODE_MINUTES: 10,
  OTP_EXPIRES_MINUTES: 10,
  MAX_IMAGE_MB: 5,
  MAX_CERTIFICATE_MB: 10,
  DONATION_REWARD_POINTS: 50, // Awarded only after a donation is accepted/approved/completed.
  ROOT_FOLDER: 'EcoLoop',
  PROFILE_FOLDER: 'Profiles',
  PRODUCT_FOLDER: 'Products',
  DONATION_FOLDER: 'Donations',
  CERTIFICATE_FOLDER: 'Certificates',
  PORTFOLIO_FOLDER: 'Portfolio'
};

const DB = {
  Users: [
    'userId', 'firstName', 'lastName', 'email', 'emailType', 'phone', 'gender',
    'city', 'state', 'stateCode', 'profilePhotoUrl', 'passwordHash',
    'passwordSalt', 'role', 'status', 'createdAt', 'updatedAt'
  ],

  States: [
    'stateId', 'stateCode', 'stateName', 'status'
  ],

  Cities: [
    'cityId', 'stateCode', 'cityName', 'status'
  ],
  Artists: [
    'artistId', 'userName', 'email', 'emailType', 'phone', 'city', 'state', 'stateCode',
    'profilePhotoUrl', 'bio', 'skills', 'experience', 'certificationUrl',
    'role', 'status', 'createdAt', 'updatedAt'
  ],
  Portfolio: [
    'portfolioId', 'artistId', 'title', 'caption', 'description', 'category',
    'beforeImageUrl', 'afterImageUrl', 'imageUrl', 'materialsUsed',
    'processDescription', 'environmentalImpact', 'productId',
    'featured', 'likes', 'views', 'status', 'createdAt', 'updatedAt'
  ],
  OtpVerifications: [
    'otpId', 'email', 'code', 'purpose', 'expiresAt', 'used', 'createdAt'
  ],
  Categories: [
    'categoryId', 'name', 'description', 'iconUrl', 'status', 'sortOrder', 'createdAt', 'updatedAt'
  ],
  Products: [
    'productId', 'sellerId', 'sellerType', 'title', 'description', 'categoryId',
    'listingType', 'condition', 'price', 'quantity', 'availableQuantity', 'imageUrls', 'deliveryMethod',
    'status', 'views', 'wishlistCount', 'salesCount', 'createdAt', 'updatedAt'
  ],
  Wishlist: [
    'wishlistId', 'userId', 'productId', 'createdAt', 'userType'
  ],
  Cart: [
    'cartItemId', 'userId', 'userType', 'productId', 'quantity',
    'isSavedForLater', 'createdAt', 'updatedAt'
  ],
  Orders: [
    'orderId', 'buyerId', 'sellerId', 'sellerType', 'productId', 'quantity',
    'unitPrice', 'subtotal', 'platformFee', 'taxAmount', 'deliveryCharge', 'deliveryMethod',
    'totalAmount', 'shippingAddress', 'status', 'paymentStatus',
    'createdAt', 'updatedAt', 'buyerType', 'stockReserved', 'couponCode', 'couponDiscount'
  ],
  Payments: [
    'paymentId', 'orderId', 'buyerId', 'sellerId', 'amount', 'method',
    'gateway', 'gatewayOrderId', 'gatewayPaymentId', 'gatewaySignature',
    'status', 'createdAt', 'verifiedAt', 'buyerType', 'sellerType'
  ],
  Addresses: [
    'addressId', 'ownerId', 'ownerType', 'label', 'name', 'phone', 'addressLine',
    'area', 'city', 'state', 'pincode', 'isDefault', 'createdAt', 'updatedAt'
  ],
  Donations: [
    'donationId', 'userId', 'title', 'description', 'categoryId', 'condition',
    'imageUrls', 'address', 'city', 'state', 'status', 'rewardPoints', 'rewardCredited', 'createdAt', 'updatedAt'
  ],
  Pickups: [
    'pickupId', 'requestType', 'requestId', 'userId', 'address', 'city', 'state',
    'preferredDate', 'preferredTime', 'status', 'createdAt', 'updatedAt'
  ],
  Tracking: [
    'trackingId', 'pickupId', 'status', 'location', 'note', 'updatedAt'
  ],
  Reviews: [
    'reviewId', 'userId', 'reviewerType', 'productId', 'artistId', 'sellerId', 'sellerType',
    'orderId', 'reviewType', 'rating', 'comment', 'status', 'createdAt', 'updatedAt'
  ],
  Reports: [
    'reportId', 'userId', 'reporterType', 'productId', 'reason', 'details', 'status', 'createdAt', 'updatedAt'
  ],
  Followers: [
    'followId', 'userId', 'artistId', 'createdAt', 'followerType', 'followerId'
  ],
  Rewards: [
    'rewardId', 'userId', 'points', 'reason', 'referenceType', 'referenceId', 'createdAt'
  ],
  RewardVouchers: [
    'voucherId', 'title', 'description', 'pointsCost', 'voucherType', 'value', 'status', 'createdAt', 'updatedAt'
  ],
  VoucherClaims: [
    'claimId', 'userId', 'voucherId', 'voucherTitle', 'pointsCost', 'claimCode', 'status', 'createdAt', 'updatedAt'
  ],
  EcoImpact: [
    'impactId', 'userId', 'itemsReused', 'itemsDonated', 'co2Saved',
    'wasteDiverted', 'ecoPoints', 'updatedAt'
  ],
  Sessions: [
    'sessionId', 'token', 'accountType', 'accountId', 'expiresAt',
    'createdAt', 'lastUsedAt', 'status'
  ],
  Notifications: [
    'notificationId', 'userId', 'userType', 'title', 'message', 'type',
    'referenceId', 'isRead', 'createdAt'
  ],
  NotificationCampaigns: [
    'campaignId', 'title', 'message', 'type', 'referenceId',
    'audience', 'targetUserId', 'targetUserType', 'status',
    'startsAt', 'endsAt', 'createdAt'
  ],
  Settings: [
    'settingsId', 'userId', 'notificationsEnabled', 'emailNotifications',
    'language', 'theme', 'createdAt', 'updatedAt'
  ],
  PasswordResets: [
    'resetId', 'accountType', 'accountId', 'email', 'code','resetToken', 'expiresAt', 'used', 'createdAt'
  ],
  AI_Chat_History: [
    'chatMessageId', 'accountType', 'accountId', 'role', 'message', 'createdAt'
  ],
  CustomServices: [
    'serviceId', 'userId', 'userName', 'userCity', 'userState', 'description', 'budget', 'photoUrls',
    'referenceArtistId', 'referenceArtistName', 'status', 'artistResponse', 'respondingArtistId',
    'respondingArtistName', 'userMessage', 'declineAction', 'declinedArtistId', 'artistResponses', 'acceptedArtistId', 'acceptedArtistName', 'workCompletedAt', 'createdAt', 'updatedAt'
  ]
};


function processRequest_(e, defaultMethod) {
  try {
    const params = e && e.parameter ? e.parameter : {};
    let body = {};

    if (e && e.postData && e.postData.contents) {
      try {
        body = JSON.parse(e.postData.contents);
      } catch (err) {
        body = {};
      }
    }

    const method = String(body._method || params._method || defaultMethod).toUpperCase();
    const path = normalizePath_(params.path || params.route || e.pathInfo || '/');
    const token = String(body.token || params.token || '');

    const request = {
      method: method,
      path: path,
      body: body,
      query: params,
      token: token
    };

    if (method === 'GET' && path === '/health') {
      return response_({
        service: 'EcoLoop API',
        status: 'ok',
        time: now_()
      });
    }

    const result = router_(request);
    return response_(result);
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    return errorResponse_(error.message || String(error), error.code || 500);
  }
}

function router_(req) {
  const method = req.method;
  const path = req.path;
  const body = req.body;
  const token = req.token;
  let match;

  // Gemini support chat and account-scoped persistent conversation history.
  if (method === 'POST' && path === '/ai/chat') return aiChat_(token, body);
  if (method === 'GET' && path === '/ai/history') return aiChatHistoryGet_(token);
  if (method === 'DELETE' && path === '/ai/history') return aiChatHistoryClear_(token);


  // Authentication & OTP routes
  if (method === 'POST' && path === '/auth/send-otp') return sendOtpRoute_(body);
  if (method === 'POST' && path === '/auth/verify-otp') return verifyOtpRoute_(body);

  // User authentication routes
  if (method === 'POST' && path === '/auth/register/user') return registerUser_(body);
  if (method === 'POST' && path === '/auth/login') return login_(body);
  if (method === 'POST' && path === '/auth/google') return googleSignIn_(body);
  if (method === 'POST' && path === '/auth/google/complete-profile') return googleCompleteProfile_(body);

  // Artist email OTP authentication routes
  if (method === 'POST' && path === '/auth/artist/register/send-otp') return artistRegisterSendOtp_(body);
  if (method === 'POST' && path === '/auth/artist/register/verify-otp') return artistRegisterVerifyOtp_(body);
  if (method === 'POST' && path === '/auth/artist/login/send-otp') return artistLoginSendOtp_(body);
  if (method === 'POST' && path === '/auth/artist/login/verify-otp') return artistLoginVerifyOtp_(body);

  // Legacy artist registration route is kept for compatibility.
  if (method === 'POST' && path === '/auth/register/artist') return registerArtist_(body);
  if (method === 'POST' && path === '/auth/logout') return logout_(token);
  if (method === 'GET' && path === '/auth/me') return requireAuth_(token).account;
  if (method === 'POST' && path === '/auth/forgot-password') return forgotPassword_(body);
  if (method === 'POST' && path === '/auth/reset-password') return resetPassword_(body);

  if (method === 'GET' && path === '/profile') return profileGet_(token);
  if (method === 'PUT' && path === '/profile') return profileUpdate_(token, body);
  if (method === 'POST' && path === '/profile/photo') return profilePhoto_(token, body);

  // Artist portfolio management (authenticated) and public portfolio discovery.
  if (method === 'GET' && path === '/artist/portfolio') return artistPortfolioList_(token);
  if (method === 'POST' && path === '/artist/portfolio') return artistPortfolioCreate_(token, body);
  match = path.match(/^\/artist\/portfolio\/(\d+)$/);
  if (method === 'PUT' && match) return artistPortfolioUpdate_(token, Number(match[1]), body);
  if (method === 'DELETE' && match) return artistPortfolioDelete_(token, Number(match[1]));
  match = path.match(/^\/artists\/(\d+)\/portfolio$/);
  if (method === 'GET' && match) return publicArtistPortfolioList_(Number(match[1]));
  match = path.match(/^\/portfolio\/(\d+)$/);
  if (method === 'GET' && match) return publicPortfolioDetails_(Number(match[1]));
  match = path.match(/^\/products\/(\d+)\/portfolio$/);
  if (method === 'GET' && match) return publicProductPortfolio_(Number(match[1]));
  if (method === 'PUT' && path === '/profile/password') return changePassword_(token, body);
  if (method === 'GET' && path === '/addresses') return addresses_(token);
  if (method === 'POST' && path === '/addresses') return createAddress_(token, body);
  match = path.match(/^\/addresses\/(\d+)$/);
  if (method === 'PUT' && match) return updateAddress_(token, Number(match[1]), body);
  if (method === 'DELETE' && match) return deleteAddress_(token, Number(match[1]));

  // Location routes
  if (method === 'GET' && path === '/locations/states') return states_();
  if (method === 'GET' && path === '/locations/cities') return cities_(req.query);

  if (method === 'GET' && path === '/categories') return categories_();
  match = path.match(/^\/categories\/(\d+)$/);
  if (method === 'GET' && match) return category_(Number(match[1]));

  // Public seller profile: aggregate profile, review and listing data in one request.
  match = path.match(/^\/public\/seller\/(user|artist|remaker|re_maker)\/(\d+)\/profile$/i);
  if (method === 'GET' && match) return publicSellerProfile_(match[1], Number(match[2]));

  if (method === 'GET' && path === '/products') return products_(req.query);
  if (method === 'POST' && path === '/products') return createProduct_(token, body);
  if (method === 'GET' && path === '/my/products') return myProducts_(token);

  match = path.match(/^\/products\/(\d+)\/validate$/);
  if (method === 'GET' && match) return productForCheckout_(Number(match[1]));

  match = path.match(/^\/products\/(\d+)$/);
  if (method === 'GET' && match) return product_(Number(match[1]));
  if (method === 'PUT' && match) return updateProduct_(token, Number(match[1]), body);
  if (method === 'DELETE' && match) return deleteProduct_(token, Number(match[1]));

  match = path.match(/^\/products\/(\d+)\/status$/);
  if (method === 'POST' && match) return productStatus_(token, Number(match[1]), body);

  if (method === 'GET' && path === '/wishlist') return wishlist_(token);
  if (method === 'POST' && path === '/wishlist') return wishlistAdd_(token, body);
  match = path.match(/^\/wishlist\/(\d+)$/);
  if (method === 'DELETE' && match) return wishlistRemove_(token, Number(match[1]));

  // Account-scoped persistent cart. Product IDs and prices are always checked server-side.
  if (method === 'GET' && path === '/cart') return cart_(token);
  if (method === 'POST' && path === '/cart') return cartAdd_(token, body);
  if (method === 'POST' && path === '/cart/clear') return cartClear_(token);
  match = path.match(/^\/cart\/(\d+)\/saved$/);
  if (method === 'PUT' && match) return cartSaved_(token, Number(match[1]), body);
  match = path.match(/^\/cart\/(\d+)$/);
  if (method === 'PUT' && match) return cartSetQuantity_(token, Number(match[1]), body);
  if (method === 'DELETE' && match) return cartRemove_(token, Number(match[1]));

  if (method === 'POST' && path === '/orders/batch') return createOrdersBatch_(token, body);
  if (method === 'POST' && path === '/orders') return createOrder_(token, body);
  if (method === 'GET' && path === '/orders') return orders_(token);
  match = path.match(/^\/orders\/(\d+)$/);
  if (method === 'GET' && match) return order_(token, Number(match[1]));
  match = path.match(/^\/orders\/(\d+)\/cancel$/);
  if (method === 'POST' && match) return cancelOrder_(token, Number(match[1]));
  match = path.match(/^\/orders\/(\d+)\/confirm-delivery$/);
  if (method === 'POST' && match) return confirmDelivery_(token, Number(match[1]));

  // Regular user selling orders (artist routes remain separate).
  if (method === 'GET' && path === '/selling/earnings') return sellingEarnings_(token);
  if (method === 'GET' && path === '/selling/orders') return userSellingOrders_(token);
  match = path.match(/^\/selling\/orders\/(\d+)\/status$/);
  if (method === 'POST' && match) return userSellingOrderStatus_(token, Number(match[1]), body);

  if (method === 'GET' && path === '/artist/orders') return artistOrders_(token);
  match = path.match(/^\/artist\/orders\/(\d+)\/status$/);
  if (method === 'POST' && match) return artistOrderStatus_(token, Number(match[1]), body);

  if (method === 'POST' && path === '/payments/razorpay/create-order') return createRazorpayOrder_(token, body);
  if (method === 'POST' && path === '/payments/razorpay/verify') return verifyRazorpayPayment_(token, body);
  if (method === 'POST' && path === '/payments/create') return createPayment_(token, body);
  if (method === 'POST' && path === '/payments/verify') return verifyPayment_(token, body);
  if (method === 'GET' && path === '/payments') return payments_(token);
  match = path.match(/^\/payments\/(\d+)$/);
  if (method === 'GET' && match) return payment_(token, Number(match[1]));

  if (method === 'POST' && path === '/donations') return createDonation_(token, body);
  if (method === 'GET' && path === '/donations') return donations_(token);
  match = path.match(/^\/donations\/(\d+)$/);
  if (method === 'GET' && match) return donation_(token, Number(match[1]));
  if (method === 'PUT' && match) return updateDonation_(token, Number(match[1]), body);
  match = path.match(/^\/donations\/(\d+)\/pickup-request$/);
  if (method === 'POST' && match) return donationPickup_(token, Number(match[1]), body);

  if (method === 'GET' && path === '/pickups') return pickups_(token);
  match = path.match(/^\/pickups\/(\d+)$/);
  if (method === 'GET' && match) return pickup_(token, Number(match[1]));
  match = path.match(/^\/pickups\/(\d+)\/cancel$/);
  if (method === 'POST' && match) return cancelPickup_(token, Number(match[1]));

  match = path.match(/^\/tracking\/(\d+)$/);
  if (method === 'GET' && match) return tracking_(token, Number(match[1]));

  // Review history and ownership-protected soft deletion.
  if (method === 'GET' && path === '/my/reviews') return myReviews_(token);
  match = path.match(/^\/reviews\/(\d+)$/);
  if (method === 'DELETE' && match) return deleteMyReview_(token, Number(match[1]));
  if (method === 'PUT' && match) return updateMyReview_(token, Number(match[1]), body);

  if (method === 'POST' && path === '/reviews/product') return reviewProduct_(token, body);
  if (method === 'GET' && path === '/artist/product-reviews') return artistProductReviews_(token);
  if (method === 'POST' && path === '/reports/product') return reportProduct_(token, body);
  match = path.match(/^\/products\/(\d+)\/review-eligibility$/);
  if (method === 'GET' && match) return productReviewEligibility_(token, Number(match[1]));
  match = path.match(/^\/products\/(\d+)\/reviews$/);
  if (method === 'GET' && match) return productReviews_(Number(match[1]));
  if (method === 'POST' && path === '/reviews/seller') return reviewSeller_(token, body);
  match = path.match(/^\/sellers\/(user|artist|remaker|re_maker)\/(\d+)\/contact$/i);
  if (method === 'GET' && match) {
    const sellerType = String(match[1] || 'user').toLowerCase();
    const sellerId = Number(match[2]);
    return sellerType === 'user'
      ? publicUserSellerContact_(sellerId)
      : publicArtistSellerContact_(sellerId);
  }
  match = path.match(/^\/sellers\/user\/(\d+)\/reviews$/i);
  if (method === 'GET' && match) return sellerReviews_('user', Number(match[1]));
  match = path.match(/^\/sellers\/user\/(\d+)\/review-eligibility$/i);
  if (method === 'GET' && match) return sellerReviewEligibility_(token, Number(match[1]));
  if (method === 'POST' && path === '/reviews/artist') return reviewArtist_(token, body);
  match = path.match(/^\/artists\/(\d+)\/reviews$/);
  if (method === 'GET' && match) return artistReviews_(Number(match[1]));

  match = path.match(/^\/artists\/(\d+)\/follow$/);
  if (method === 'POST' && match) return followArtist_(token, Number(match[1]));
  if (method === 'DELETE' && match) return unfollowArtist_(token, Number(match[1]));
  match = path.match(/^\/artists\/(\d+)\/followers$/);
  if (method === 'GET' && match) return followers_(Number(match[1]), token);
  if (method === 'GET' && path === '/my/following') return following_(token);

  if (method === 'GET' && path === '/rewards') return rewards_(token);
  if (method === 'GET' && path === '/rewards/history') return rewardHistory_(token);
  if (method === 'POST' && path === '/rewards/claim') return claimRewardVoucher_(token, body);
  if (method === 'GET' && path === '/rewards/claims') return rewardClaims_(token);

  if (method === 'GET' && path === '/eco-impact') return ecoImpact_(token);

  if (method === 'GET' && path === '/artist/analytics') return artistAnalytics_(token);
  if (method === 'GET' && path === '/artist/analytics/products') return artistProductAnalytics_(token);
  if (method === 'GET' && path === '/artist/analytics/earnings') return artistEarnings_(token);

  // Public artist directory used by the User-side All Artists screen.
  if (method === 'GET' && path === '/artists') return publicArtists_(token);

  // Custom service marketplace (user requests and artist responses).
  if (method === 'GET' && path === '/custom-services/artists') return customServiceArtists_(token);
  if (method === 'POST' && path === '/custom-services') return createCustomService_(token, body);
  if (method === 'GET' && path === '/custom-services/mine') return myCustomServices_(token);
  if (method === 'GET' && path === '/artist/custom-services') return artistCustomServices_(token);
  match = path.match(/^\/custom-services\/(\d+)$/);
  if (method === 'GET' && match) return customServiceDetails_(token, Number(match[1]));
  match = path.match(/^\/custom-services\/(\d+)\/message$/);
  if (method === 'POST' && match) return addCustomServiceUserMessage_(token, Number(match[1]), body);
  match = path.match(/^\/custom-services\/(\d+)\/reassign$/);
  if (method === 'POST' && match) return reassignCustomService_(token, Number(match[1]), body);
  match = path.match(/^\/artist\/custom-services\/(\d+)\/respond$/);
  if (method === 'POST' && match) return respondCustomService_(token, Number(match[1]), body);
  match = path.match(/^\/custom-services\/(\d+)\/offer-decision$/);
  if (method === 'POST' && match) return decideCustomServiceOffer_(token, Number(match[1]), body);
  match = path.match(/^\/custom-services\/(\d+)\/work-done$/);
  if (method === 'POST' && match) return completeCustomService_(token, Number(match[1]));

  if (method === 'GET' && path === '/notifications') return notifications_(token);
  match = path.match(/^\/notifications\/(\d+)\/read$/);
  if (method === 'POST' && match) return notificationRead_(token, Number(match[1]));

  if (method === 'GET' && path === '/settings') return settingsGet_(token);
  if (method === 'PUT' && path === '/settings') return settingsUpdate_(token, body);

  if (method === 'DELETE' && path === '/account') return deleteAccount_(token);

  throw apiError_(404, 'Endpoint not found: ' + method + ' ' + path);
}

// OTP HELPER FUNCTIONS

function generateOtp_() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function sendEmailOtp_(recipientEmail, subject, bodyText) {
  try {
    GmailApp.sendEmail(recipientEmail, subject, bodyText);
  } catch (err) {
    MailApp.sendEmail(recipientEmail, subject, bodyText);
  }
}

function createAndSendOtp_(email, purpose) {
  const code = generateOtp_();
  const expiresAt = formatIstDate_(new Date(Date.now() + CONFIG.OTP_EXPIRES_MINUTES * 60 * 1000));

  append_('OtpVerifications', {
    otpId: nextId_('OtpVerifications', 'otpId'),
    email: email,
    code: code,
    purpose: purpose,
    expiresAt: expiresAt,
    used: 'false',
    createdAt: now_()
  });

  const subject = '[EcoLoop] Your Verification OTP Code';
  const message = 'Hello,\n\nYour OTP code for EcoLoop (' + purpose + ') is: ' + code + '\n\nThis code is valid for 10 minutes.\n\nThank you,\nEcoLoop Team';

  sendEmailOtp_(email, subject, message);

  return {
    sent: true,
    expiresAt: expiresAt
  };
}

function verifyOtpInternal_(email, code, purpose) {
  const targetEmail = email_(email);
  const rows = getRows_('OtpVerifications').reverse();

  const record = rows.find(function (row) {
    return (
      email_(row.email) === targetEmail &&
      String(row.code) === String(code) &&
      String(row.purpose) === purpose &&
      String(row.used) !== 'true' &&
      parseIstDate_(row.expiresAt).getTime() > Date.now()
    );
  });

  if (!record) {
    throw apiError_(400, 'Invalid or expired OTP code.');
  }

  update_('OtpVerifications', 'otpId', Number(record.otpId), { used: 'true' });
  return true;
}

function createPasswordResetToken_(email) {
  const user = find_('Users', 'email', email);

  if (!user) {
    throw apiError_(404, 'Account not found.');
  }

  const resetToken = randomToken_();

  const expiresAt = formatIstDate_(
    new Date(Date.now() + CONFIG.RESET_CODE_MINUTES * 60 * 1000)
  );

  // Invalidate any previous unused reset tokens
  const existingResets = getRows_('PasswordResets');

  existingResets.forEach(function (row) {
    if (
      email_(row.email) === email_(email) &&
      String(row.accountType).toLowerCase() === 'user' &&
      String(row.used).toLowerCase() !== 'true'
    ) {
      update_(
        'PasswordResets',
        'resetId',
        Number(row.resetId),
        {
          used: 'true'
        }
      );
    }
  });

  append_('PasswordResets', {
    resetId: nextId_('PasswordResets', 'resetId'),
    accountType: 'user',
    accountId: Number(user.userId),
    email: email,
    code: '',
    resetToken: resetToken,
    expiresAt: expiresAt,
    used: 'false',
    createdAt: now_()
  });

  return {
    resetToken: resetToken,
    expiresAt: expiresAt
  };
}

function validatePasswordResetToken_(email, resetToken) {
  const targetEmail = email_(email);
  const targetToken = String(resetToken || '').trim();

  if (!targetToken) {
    throw apiError_(400, 'Reset authorization is required.');
  }

  const rows = getRows_('PasswordResets').reverse();

  const record = rows.find(function (row) {
    return (
      email_(row.email) === targetEmail &&
      String(row.accountType).toLowerCase() === 'user' &&
      String(row.resetToken || '') === targetToken &&
      String(row.used).toLowerCase() !== 'true' &&
      parseIstDate_(row.expiresAt).getTime() > Date.now()
    );
  });

  if (!record) {
    throw apiError_(400, 'Invalid or expired password reset authorization.');
  }

  return record;
}

function sendOtpRoute_(b) {
  required_(b, ['email', 'purpose']);

  const email = email_(b.email);
  const purpose = String(b.purpose).toLowerCase();

  if (purpose === 'artist_registration') {
    emailAvailable_(email);

  } else if (purpose === 'forgot_password') {
  const user = find_('Users', 'email', email);

  if (!user) {
    throw new Error(
      'Email is not registered. Please enter your registered email address.'
    );
  }
}

  return createAndSendOtp_(email, purpose);
}
function verifyOtpRoute_(b) {
  required_(b, ['email', 'code', 'purpose']);

  const email = email_(b.email);
  const purpose = String(b.purpose).toLowerCase();

  const verified = verifyOtpInternal_(
    email,
    b.code,
    purpose
  );

  // USER FORGOT PASSWORD
  if (purpose === 'forgot_password') {
    const resetData = createPasswordResetToken_(email);

    return {
      verified: verified,
      resetToken: resetData.resetToken,
      expiresAt: resetData.expiresAt
    };
  }

  // Existing Artist/other OTP flows remain unchanged
  return {
    verified: verified
  };
}

// AUTHENTICATION & REGISTRATION

function registerUser_(b) {
  required_(b, [
    'firstName', 'lastName', 'email', 'phone', 'gender',
    'city', 'state', 'stateCode', 'password'
  ]);

  const email = email_(b.email);
  const phone = clean_(b.phone);

  // USER ONLY duplicate checks
  const existingUserEmail = find_('Users', 'email', email);

  let existingUserPhone = null;

  if (phone) {
    existingUserPhone = getRows_('Users').find(function (row) {
      return clean_(row.phone) === phone;
    });
  }

  // Both email and phone already exist
  if (existingUserEmail && existingUserPhone) {
    throw apiError_(
      409,
      'Email and phone number are already registered. Please login instead.'
    );
  }

  // Only email already exists
  if (existingUserEmail) {
    throw apiError_(
      409,
      'Email is already registered. Please use another email or login.'
    );
  }

  // Only phone already exists
  if (existingUserPhone) {
    throw apiError_(
      409,
      'Phone number is already registered. Please use another number or login.'
    );
  }

  const stateCode = clean_(b.stateCode).toUpperCase();
  const stateName = clean_(b.state);
  const cityName = clean_(b.city);

  validateLocation_(stateCode, stateName, cityName);

  const id = nextId_('Users', 'userId');
  const salt = randomToken_();
  const hash = passwordHash_(b.password, salt);
  const timestamp = now_();

  // Profile photo is intentionally not handled during registration.
  // Users can upload or change their profile photo only from the Profile page
  // through POST /profile/photo after login.
  const photoUrl = '';

  append_('Users', {
    userId: id,
    firstName: clean_(b.firstName),
    lastName: clean_(b.lastName),
    email: email,
    emailType: 'email',
    phone: phone,
    gender: clean_(b.gender),
    city: cityName,
    state: stateName,
    stateCode: stateCode,
    profilePhotoUrl: photoUrl,
    passwordHash: hash,
    passwordSalt: salt,
    role: 'user',
    status: 'active',
    createdAt: timestamp,
    updatedAt: timestamp
  });

  createSettings_(id);
  createEcoImpact_(id);

  return loginInternal_('user', id);
}

function registerArtist_(b) {
  required_(b, [
    'userName', 'email', 'phone', 'city', 'state', 'stateCode',
    'bio', 'skills', 'experience', 'otp'
  ]);

  const email = email_(b.email);
  emailAvailable_(email);
  artistPhoneAvailable_(b.phone);

  // Artist registration is completed only after the email OTP is verified.
  verifyOtpInternal_(email, b.otp, 'artist_registration');

  const stateCode = clean_(b.stateCode).toUpperCase();
  const stateName = clean_(b.state);
  const cityName = clean_(b.city);
  validateLocation_(stateCode, stateName, cityName);

  const id = nextId_('Artists', 'artistId');

  // Profile photo is intentionally not handled during registration.
  // Artists can upload or change their profile photo only from the Profile page
  // through POST /profile/photo after login.
  const photoUrl = '';
  let certificateUrl = '';

  if (b.certificationBase64) {
    certificateUrl = saveFile_(
      b.certificationBase64,
      b.certificationFileName || ('artist_' + id + '_certificate'),
      b.certificationMimeType || 'application/octet-stream',
      CONFIG.CERTIFICATE_FOLDER,
      CONFIG.MAX_CERTIFICATE_MB
    );
  }

  const timestamp = now_();

  append_('Artists', {
    artistId: id,
    userName: clean_(b.userName),
    email: email,
    emailType: 'email',
    phone: clean_(b.phone),
    city: cityName,
    state: stateName,
    stateCode: stateCode,
    profilePhotoUrl: photoUrl,
    bio: clean_(b.bio),
    skills: clean_(b.skills),
    experience: clean_(b.experience),
    certificationUrl: certificateUrl,
    role: 'artist',
    status: 'active',
    createdAt: timestamp,
    updatedAt: timestamp
  });

  createEcoImpact_(id);

  return loginInternal_('artist', id);
}

// GOOGLE SIGN-IN
// Initial integration endpoint. Uses Google's tokeninfo endpoint for testing only.
// Before public production release, replace tokeninfo with production-grade
// Google ID-token signature verification (JWKS/signature, issuer, expiry, audience).

function googleSignIn_(b) {
  required_(b, ['idToken', 'role']);
  const role = String(b.role || '').trim().toLowerCase();
  if (role !== 'user' && role !== 'artist') throw apiError_(400, 'Invalid account role.');

  const claims = verifyGoogleIdToken_(b.idToken);
  const email = email_(claims.email);
  if (!email) throw apiError_(401, 'Google account email is missing.');

  const sheetName = role === 'user' ? 'Users' : 'Artists';
  const idField = role === 'user' ? 'userId' : 'artistId';
  const rows = getRows_(sheetName);
  const account = rows.find(function (row) {
    return email_(row.email) === email &&
      String(row.emailType || 'email').trim().toLowerCase() === 'google';
  });

  if (account) {
  if (String(account.status || '').trim().toLowerCase() !== 'active') {
    throw apiError_(403, 'This account is not active.');
  }

  // Existing Google account: sign in directly if its profile is complete.
  if (googleProfileComplete_(role, account)) {
    return loginInternal_(role, Number(account[idField]));
  }

  // Never create another account or silently treat an existing account
  // as a brand-new registration.
  throw apiError_(
    409,
    'Your Google account already exists, but its profile is incomplete. Please contact support.'
  );
}

  // Never silently convert or link an existing password/OTP account.
  const sameEmail = getRows_(role === 'user' ? 'Users' : 'Artists').find(function (row) {
    return email_(row.email) === email;
  });
  if (sameEmail) {
    throw apiError_(409,
      'An account already exists with this email. Sign in using your existing method before linking Google.');
  }

  // New accounts are created only after the role-specific completion form is submitted.
  return {
    profileRequired: true,
    isNewAccount: true,
    role: role,
    googleProfile: googleProfileFromClaims_(claims)
  };
}

function googleCompleteProfile_(b) {
  required_(b, ['idToken', 'role']);
  const role = String(b.role || '').trim().toLowerCase();
  if (role !== 'user' && role !== 'artist') throw apiError_(400, 'Invalid account role.');

  const claims = verifyGoogleIdToken_(b.idToken);
  const email = email_(claims.email);
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    const sheetName = role === 'user' ? 'Users' : 'Artists';
    const idField = role === 'user' ? 'userId' : 'artistId';
    const existing = getRows_(sheetName).find(function (row) {
      return email_(row.email) === email;
    });

    if (existing) {
      if (String(existing.emailType || 'email').trim().toLowerCase() !== 'google') {
        throw apiError_(409,
          'An account already exists with this email. Please sign in using your existing method.');
      }
      if (String(existing.status || '').trim().toLowerCase() !== 'active') {
        throw apiError_(403, 'This account is not active.');
      }
      if (googleProfileComplete_(role, existing)) {
        return loginInternal_(role, Number(existing[idField]));
      }
      // Complete the existing Google-created account without making a duplicate.
      applyGoogleProfileFields_(role, existing, b);
      const updated = find_(sheetName, idField, Number(existing[idField]));
      if (!googleProfileComplete_(role, updated)) {
        throw apiError_(400, 'Please complete all required profile fields.');
      }
      update_(sheetName, idField, Number(existing[idField]), {
        status: 'active',
        updatedAt: now_()
      });
      return loginInternal_(role, Number(existing[idField]));
    }

    const timestamp = now_();
    const profileName = clean_(b.firstName || b.userName || claims.given_name || claims.name || '');
    const phone = clean_(b.phone);
    const stateCode = clean_(b.stateCode).toUpperCase();
    const stateName = clean_(b.state);
    const cityName = clean_(b.city);

    required_(b, role === 'user'
      ? ['firstName', 'lastName', 'phone', 'gender', 'city', 'state', 'stateCode']
      : ['userName', 'phone', 'city', 'state', 'stateCode', 'bio', 'skills', 'experience']);

    if (!phone) throw apiError_(400, 'Phone number is required.');
    validateLocation_(stateCode, stateName, cityName);
    if (role === 'user') {
      if (!clean_(b.firstName || claims.given_name) ||
          !clean_(b.lastName || claims.family_name) ||
          !clean_(b.gender)) {
        throw apiError_(400, 'First name, last name, and gender are required.');
      }
    } else if (!clean_(b.userName || claims.name) ||
        !clean_(b.bio) || !clean_(b.skills) || !clean_(b.experience)) {
      throw apiError_(400, 'Name, bio, skills, and experience are required.');
    }

    if (role === 'user') {
      const duplicatePhone = getRows_('Users').find(function (row) {
        return clean_(row.phone) === phone;
      });
      if (duplicatePhone) throw apiError_(409, 'Phone number is already registered. Please use another number.');

      const id = nextId_('Users', 'userId');
      append_('Users', {
        userId: id,
        firstName: clean_(b.firstName || claims.given_name || profileName),
        lastName: clean_(b.lastName || claims.family_name || ''),
        email: email,
        emailType: 'google',
        phone: phone,
        gender: clean_(b.gender),
        city: cityName,
        state: stateName,
        stateCode: stateCode,
        profilePhotoUrl: '',
        passwordHash: '',
        passwordSalt: '',
        role: 'user',
        status: 'active',
        createdAt: timestamp,
        updatedAt: timestamp
      });
      createSettings_(id);
      createEcoImpact_(id);
      return loginInternal_('user', id);
    }

    const duplicatePhone = getRows_('Artists').find(function (row) {
      return clean_(row.phone) === phone;
    });
    if (duplicatePhone) throw apiError_(409, 'Phone number is already registered. Please use another number.');

    const id = nextId_('Artists', 'artistId');
    append_('Artists', {
      artistId: id,
      userName: clean_(b.userName || claims.name || profileName),
      email: email,
      emailType: 'google',
      phone: phone,
      city: cityName,
      state: stateName,
      stateCode: stateCode,
      profilePhotoUrl: '',
      bio: clean_(b.bio),
      skills: clean_(b.skills),
      experience: clean_(b.experience),
      certificationUrl: '',
      role: 'artist',
      status: 'active',
      createdAt: timestamp,
      updatedAt: timestamp
    });
    createEcoImpact_(id);
    return loginInternal_('artist', id);
  } finally {
    lock.releaseLock();
  }
}

function verifyGoogleIdToken_(idTokenValue) {
  const idToken = String(idTokenValue || '').trim();
  if (!idToken) throw apiError_(400, 'Google ID token is required.');

  const clientId = PropertiesService.getScriptProperties().getProperty('GOOGLE_WEB_CLIENT_ID');
  if (!clientId) throw apiError_(500, 'Google authentication is not configured.');

  const verificationResponse = UrlFetchApp.fetch(
    'https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(idToken),
    { method: 'get', muteHttpExceptions: true }
  );
  if (verificationResponse.getResponseCode() !== 200) {
    throw apiError_(401, 'Google token verification failed.');
  }

  let claims;
  try {
    claims = JSON.parse(verificationResponse.getContentText());
  } catch (err) {
    throw apiError_(401, 'Invalid Google token response.');
  }

  if (String(claims.aud || '') !== String(clientId)) throw apiError_(401, 'Google token audience mismatch.');
  if (claims.iss !== 'accounts.google.com' && claims.iss !== 'https://accounts.google.com') {
    throw apiError_(401, 'Invalid Google token issuer.');
  }
  if (!claims.exp || Number(claims.exp) * 1000 <= Date.now()) throw apiError_(401, 'Google token has expired.');
  if (String(claims.email_verified).toLowerCase() !== 'true') throw apiError_(401, 'Your Google email is not verified.');
  if (!email_(claims.email)) throw apiError_(401, 'Google account email is missing.');
  return claims;
}

function googleProfileFromClaims_(claims) {
  return {
    email: email_(claims.email),
    firstName: clean_(claims.given_name || ''),
    lastName: clean_(claims.family_name || ''),
    name: clean_(claims.name || ''),
    photoUrl: clean_(claims.picture || '')
  };
}

function googleProfileComplete_(role, account) {
  if (role === 'user') {
    // Gender may be blank on older rows because previous profile updates could
    // accidentally clear it. It is not an authentication credential and must
    // not prevent an existing active Google account from signing in.
    return !!(clean_(account.firstName) && clean_(account.lastName) &&
      clean_(account.phone) && clean_(account.city) &&
      clean_(account.state) && clean_(account.stateCode));
  }
  return !!(clean_(account.userName) && clean_(account.phone) &&
    clean_(account.city) && clean_(account.state) && clean_(account.stateCode) &&
    clean_(account.bio) && clean_(account.skills) && clean_(account.experience));
}

function applyGoogleProfileFields_(role, account, b) {
  const sheetName = role === 'user' ? 'Users' : 'Artists';
  const idField = role === 'user' ? 'userId' : 'artistId';
  const updates = {};
  if (role === 'user') {
    ['firstName', 'lastName', 'phone', 'gender', 'city', 'state', 'stateCode'].forEach(function (key) {
      if (b[key] !== undefined) updates[key] = clean_(b[key]);
    });
  } else {
    ['userName', 'phone', 'city', 'state', 'stateCode', 'bio', 'skills', 'experience'].forEach(function (key) {
      if (b[key] !== undefined) updates[key] = clean_(b[key]);
    });
  }
  const stateCode = String(updates.stateCode !== undefined ? updates.stateCode : account.stateCode || '').trim().toUpperCase();
  const stateName = String(updates.state !== undefined ? updates.state : account.state || '').trim();
  const cityName = String(updates.city !== undefined ? updates.city : account.city || '').trim();
  if (stateCode && stateName && cityName) validateLocation_(stateCode, stateName, cityName);
  updates.updatedAt = now_();
  update_(sheetName, idField, Number(account[idField]), updates);
}

// ARTIST EMAIL OTP AUTHENTICATION

function artistRegisterSendOtp_(b) {
  required_(b, ['email']);

  const email = email_(b.email);

  // CHECK EMAIL
  
  const existingArtist = find_('Artists', 'email', email);

  if (existingArtist) {
    throw apiError_(
      409,
      'Email is already registered. Please login instead.'
    );
  }

  // CHECK PHONE
  
  if (b.phone) {
    const phone = String(b.phone).trim();

    if (phone !== '') {
      const existingPhone = find_(
        'Artists',
        'phone',
        phone
      );

      if (existingPhone) {
        throw apiError_(
          409,
          'Phone number is already registered. Please login instead.'
        );
      }
    }
  }

  // EVERYTHING IS NEW
  
  return createAndSendOtp_(
    email,
    'artist_registration'
  );
}

function artistRegisterVerifyOtp_(b) {
  required_(b, [
    'userName', 'email', 'phone', 'city', 'state', 'stateCode',
    'bio', 'skills', 'experience', 'otp'
  ]);

  return registerArtist_(b);
}
function artistLoginSendOtp_(b) {
  required_(b, ['email']);

  const email = email_(b.email);

  const artist = find_('Artists', 'email', email);

  // Artist account does not exist
  if (!artist) {
    throw apiError_(
      404,
      "You don't have an artist account. Please create an account first."
    );
  }

  // Artist account exists but is not active
  if (String(artist.status).toLowerCase() !== 'active') {
    throw apiError_(
      403,
      'Your artist account is not active. Please contact support.'
    );
  }

  // Artist exists and is active → send OTP
  return createAndSendOtp_(email, 'artist_login');
}
function artistLoginVerifyOtp_(b) {
  required_(b, ['email', 'otp']);

  const email = email_(b.email);
  verifyOtpInternal_(email, b.otp, 'artist_login');

  const artist = find_('Artists', 'email', email);
  if (!artist) throw apiError_(401, 'Artist account not found.');
  if (String(artist.status) !== 'active') {
    throw apiError_(403, 'Artist account is not active.');
  }

  return loginInternal_('artist', Number(artist.artistId));
}
function forgotPassword_(b) {
  required_(b, ['email']);

  const email = email_(b.email);
  const role = String(b.role || '').toLowerCase();

  // Artists do not use passwords.
  if (role === 'artist') {
    throw apiError_(
      400,
      'Artists use email OTP login instead of a password.'
    );
  }

  // USER ONLY
  const user = find_('Users', 'email', email);

  // Email is not registered
  if (!user) {
    throw apiError_(
      404,
      'Email is not registered. Please enter your registered email address.'
    );
  }

  // Registered user → send OTP
  return createAndSendOtp_(email, 'forgot_password');
}
function resetPassword_(b) {
  required_(b, ['email', 'resetToken', 'newPassword']);

  const email = email_(b.email);
  const role = String(b.role || '').toLowerCase();

  // Artists do not use passwords.
  if (role === 'artist') {
    throw apiError_(
      400,
      'Artists use email OTP login instead of a password.'
    );
  }

  // Validate the temporary reset authorization
  const resetRecord = validatePasswordResetToken_(
    email,
    b.resetToken
  );

  const row = find_('Users', 'email', email);

  if (!row) {
    throw apiError_(404, 'Account not found.');
  }

  // Extra safety: make sure token belongs to this exact user
  if (Number(resetRecord.accountId) !== Number(row.userId)) {
    throw apiError_(400, 'Invalid password reset authorization.');
  }

  const id = Number(row.userId);
  const salt = randomToken_();

  update_('Users', 'userId', id, {
    passwordHash: passwordHash_(b.newPassword, salt),
    passwordSalt: salt,
    updatedAt: now_()
  });

  // Token can only be used once
  update_(
    'PasswordResets',
    'resetId',
    Number(resetRecord.resetId),
    {
      used: 'true'
    }
  );

  return {
    passwordReset: true
  };
}

// CORE & UTILITY FUNCTIONS

function login_(b) {
  // This endpoint is for User email + password authentication.
  required_(b, ['email', 'password']);
  const email = email_(b.email);
  const role = String(b.role || '').toLowerCase();

  if (role === 'artist') {
    throw apiError_(400, 'Artists use email OTP login instead of a password.');
  }

const user = find_('Users', 'email', email);
if (!user) {
  throw apiError_(
    404,
    'Account not found. Please create an account first.'
  );
}

return authenticate_('user', user, b.password);
}

function authenticate_(type, row, password) {
  if (String(row.status) !== 'active') {
    throw apiError_(403, 'Account is not active.');
  }

  const hash = passwordHash_(password, row.passwordSalt);

  if (hash !== String(row.passwordHash)) {
    throw apiError_(
      401,
      'Incorrect password. Please try again.'
    );
  }

  const id = Number(type === 'user' ? row.userId : row.artistId);
  return loginInternal_(type, id);
}
function loginInternal_(type, id) {
  const token = randomToken_() + randomToken_();
  const timestamp = now_();
  const expires = formatIstDate_(new Date(Date.now() + CONFIG.SESSION_DAYS * 24 * 60 * 60 * 1000));
  const sessionId = nextId_('Sessions', 'sessionId');

  append_('Sessions', {
    sessionId: sessionId,
    token: token,
    accountType: type,
    accountId: id,
    expiresAt: expires,
    createdAt: timestamp,
    lastUsedAt: timestamp,
    status: 'active'
  });

  return {
    token: token,
    tokenType: 'Session',
    expiresAt: expires,
    role: type,
    accountId: id,
    account: account_(type, id)
  };
}

function logout_(token) {
  const auth = requireAuth_(token);
  const session = find_('Sessions', 'token', token);

  if (session) {
    update_('Sessions', 'sessionId', Number(session.sessionId), {
      status: 'revoked',
      lastUsedAt: now_()
    });
  }

  return {
    loggedOut: true,
    accountId: auth.accountId
  };
}

function profileGet_(token) {
  return requireAuth_(token).account;
}

function profileUpdate_(token, b) {
  const auth = requireAuth_(token);
  const sheet = auth.accountType === 'user' ? 'Users' : 'Artists';
  const idField = auth.accountType === 'user' ? 'userId' : 'artistId';
  const current = auth.account || {};
  const fields = auth.accountType === 'user'
    ? ['firstName', 'lastName', 'phone', 'city', 'state', 'stateCode']
    : ['userName', 'phone', 'city', 'state', 'stateCode', 'bio', 'skills', 'experience'];

  const updates = {};
  fields.forEach(function (field) {
    // Do not overwrite saved values with empty/missing form fields.
    // In particular, user profile edits do not include gender; older clients
    // may still send gender: '' and must not erase the saved value.
    if (b[field] !== undefined) {
      const value = clean_(b[field]);
      if (value !== '') updates[field] = value;
    }
  });

  // Gender is only updated when a non-empty value is explicitly provided.
  // An omitted/blank gender from an edit-profile request preserves the sheet value.
  if (auth.accountType === 'user' && b.gender !== undefined) {
    const gender = clean_(b.gender);
    if (gender !== '') updates.gender = gender;
  }

  // Reuse the authenticated account snapshot instead of rescanning the sheet.
  if (b.city !== undefined || b.state !== undefined || b.stateCode !== undefined) {
    const stateCode = String(b.stateCode !== undefined ? b.stateCode : current.stateCode || '').trim().toUpperCase();
    const stateName = String(b.state !== undefined ? b.state : current.state || '').trim();
    const cityName = String(b.city !== undefined ? b.city : current.city || '').trim();
    validateLocation_(stateCode, stateName, cityName);
    updates.city = cityName;
    updates.state = stateName;
    updates.stateCode = stateCode;
  }

  updates.updatedAt = now_();
  update_(sheet, idField, auth.accountId, updates);

  return Object.assign({}, current, updates, {
    role: auth.accountType,
    status: current.status
  });
}

function profilePhoto_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['base64']);

  const url = saveFile_(
    b.base64,
    b.fileName || (auth.accountType + '_' + auth.accountId + '_profile.jpg'),
    b.mimeType || 'image/jpeg',
    CONFIG.PROFILE_FOLDER,
    CONFIG.MAX_IMAGE_MB
  );

  const sheet = auth.accountType === 'user' ? 'Users' : 'Artists';
  const idField = auth.accountType === 'user' ? 'userId' : 'artistId';

  update_(sheet, idField, auth.accountId, {
    profilePhotoUrl: url,
    updatedAt: now_()
  });

  return { profilePhotoUrl: url };
}

function changePassword_(token, b) {
  const auth = requireUser_(token);
  required_(b, ['currentPassword', 'newPassword']);

  const row = find_('Users', 'userId', auth.accountId);
  if (!row) throw apiError_(404, 'User account not found.');

  const currentHash = passwordHash_(b.currentPassword, row.passwordSalt);
  if (currentHash !== String(row.passwordHash)) {
    throw apiError_(400, 'Current password is incorrect.');
  }

  const salt = randomToken_();

  update_('Users', 'userId', auth.accountId, {
    passwordHash: passwordHash_(b.newPassword, salt),
    passwordSalt: salt,
    updatedAt: now_()
  });

  return { passwordChanged: true };
}

// LOCATION FUNCTIONS

function states_() {
  const cache = CacheService.getScriptCache();
  const cacheKey = 'location_states_v1';
  const cached = cache.get(cacheKey);
  if (cached) {
    try { return JSON.parse(cached); } catch (ignored) {}
  }

  const result = getRows_('States')
    .filter(function (row) {
      return String(row.status || 'active').trim().toLowerCase() === 'active';
    })
    .sort(function (a, b) {
      return String(a.stateName || '').localeCompare(String(b.stateName || ''));
    })
    .map(function (row) {
      return {
        stateId: Number(row.stateId),
        stateCode: String(row.stateCode || '').trim().toUpperCase(),
        stateName: String(row.stateName || '').trim()
      };
    });

  // Apps Script cache entries have a size limit. If caching fails, the API
  // should still return the data normally.
  try { cache.put(cacheKey, JSON.stringify(result), 600); } catch (ignored) {}
  return result;
}

function cities_(q) {
  const stateCode = String((q && q.stateCode) || '').trim().toUpperCase();
  if (!stateCode) throw apiError_(400, 'stateCode is required.');

  const cache = CacheService.getScriptCache();
  const cacheKey = 'location_cities_v1_' + stateCode;
  const cached = cache.get(cacheKey);
  if (cached) {
    try { return JSON.parse(cached); } catch (ignored) {}
  }

  // Check that the requested state exists and is active. State data is also
  // cached by states_(), avoiding a full sheet read on repeated requests.
  const state = states_().find(function (row) {
    return String(row.stateCode || '').trim().toUpperCase() === stateCode;
  });
  if (!state) throw apiError_(404, 'State not found or inactive.');

  const result = getRows_('Cities')
    .filter(function (row) {
      return String(row.stateCode || '').trim().toUpperCase() === stateCode &&
        String(row.status || 'active').trim().toLowerCase() === 'active';
    })
    .sort(function (a, b) {
      return String(a.cityName || '').localeCompare(String(b.cityName || ''));
    })
    .map(function (row) {
      return {
        cityId: Number(row.cityId),
        stateCode: String(row.stateCode || '').trim().toUpperCase(),
        cityName: String(row.cityName || '').trim()
      };
    });

  try { cache.put(cacheKey, JSON.stringify(result), 600); } catch (ignored) {}
  return result;
}

function validateLocation_(stateCode, stateName, cityName) {
  const code = String(stateCode || '').trim().toUpperCase();
  const state = String(stateName || '').trim();
  const city = String(cityName || '').trim();
  if (!code || !state || !city) throw apiError_(400, 'State and city are required.');

  const validState = getRows_('States').find(function (row) {
    return String(row.stateCode || '').trim().toUpperCase() === code &&
      String(row.stateName || '').trim().toLowerCase() === state.toLowerCase() &&
      String(row.status || 'active').toLowerCase() === 'active';
  });
  if (!validState) throw apiError_(400, 'Invalid state selection.');

  const validCity = getRows_('Cities').find(function (row) {
    return String(row.stateCode || '').trim().toUpperCase() === code &&
      String(row.cityName || '').trim().toLowerCase() === city.toLowerCase() &&
      String(row.status || 'active').toLowerCase() === 'active';
  });
  if (!validCity) throw apiError_(400, 'Invalid city selection for the selected state.');
}

function categories_() {
  // Categories are shared reference data. Cache briefly to avoid reading the
  // same sheet on every marketplace/category screen request. This endpoint is
  // read-only in the current API, so this does not affect transactional flows.
  const cache = CacheService.getScriptCache();
  const cacheKey = 'categories_active_v1';
  try {
    const cached = cache.get(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch (ignored) {}

  const result = getRows_('Categories')
    .filter(function (row) {
      return String(row.status) === 'active';
    })
    .sort(function (a, b) {
      return Number(a.sortOrder || 0) - Number(b.sortOrder || 0);
    })
    .map(function (row) {
      return {
        categoryId: Number(row.categoryId),
        name: row.name,
        description: row.description || '',
        iconUrl: row.iconUrl || '',
        status: row.status,
        sortOrder: Number(row.sortOrder || 0)
      };
    });

  // Cache failures must never fail the API request. TTL is 5 minutes.
  try { cache.put(cacheKey, JSON.stringify(result), 300); } catch (ignored) {}
  return result;
}

function category_(id) {
  const row = find_('Categories', 'categoryId', id);
  if (!row) throw apiError_(404, 'Category not found.');

  return {
    categoryId: Number(row.categoryId),
    name: row.name,
    description: row.description || '',
    iconUrl: row.iconUrl || '',
    status: row.status,
    sortOrder: Number(row.sortOrder || 0)
  };
}


/**
 * Returns a public seller profile using a single read of each relevant Sheet.
 * Review counts and rating are based on active seller/artist reviews only;
 * product reviews are intentionally excluded from seller reputation.
 */
function publicSellerProfile_(requestedType, sellerId) {
  const typeRaw = String(requestedType || 'user').toLowerCase();
  const sellerType = (typeRaw === 'remaker' || typeRaw === 're_maker') ? 'artist' : typeRaw;
  const accountSheet = sellerType === 'artist' ? 'Artists' : 'Users';
  const idField = sellerType === 'artist' ? 'artistId' : 'userId';
  const account = getRows_(accountSheet).find(function (r) {
    return Number(r[idField]) === Number(sellerId) && String(r.status || 'active').toLowerCase() === 'active';
  });
  if (!account) throw apiError_(404, 'Seller not found.');

  const products = getRows_('Products');
  const orders = getRows_('Orders');
  const reviews = getRows_('Reviews');
  const categories = getRows_('Categories');
  const users = getRows_('Users');
  const artists = getRows_('Artists');
  const portfolio = getRows_('Portfolio');
  const followers = getRows_('Followers');
  const ownProducts = products.filter(function (p) {
    return Number(p.sellerId) === Number(sellerId) &&
      String(p.sellerType || 'user').toLowerCase() === sellerType;
  });
  const activeProducts = ownProducts.filter(function (p) {
    return String(p.status || '').toLowerCase() === 'published' &&
      Number(p.availableQuantity || p.quantity || 0) > 0;
  }).sort(function (a, b) {
    return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
  });
  const ownReviews = reviews.filter(function (r) {
    if (String(r.status || 'active').toLowerCase() !== 'active') return false;
    const reviewType = String(r.reviewType || '').toLowerCase();
    if (reviewType === 'product' || (Number(r.productId || 0) > 0 && !reviewType)) return false;
    if (sellerType === 'artist') {
      return Number(r.artistId) === Number(sellerId) ||
        (Number(r.sellerId) === Number(sellerId) && String(r.sellerType || '').toLowerCase() === 'artist');
    }
    return Number(r.sellerId) === Number(sellerId) && String(r.sellerType || 'user').toLowerCase() === 'user';
  });
  const ratings = ownReviews.map(function (r) { return Number(r.rating || 0); }).filter(function (n) { return n >= 1 && n <= 5; });
  const average = ratings.length ? ratings.reduce(function (sum, n) { return sum + n; }, 0) / ratings.length : 0;
  const positiveCount = ratings.filter(function (n) { return n >= 4; }).length;
  const soldOrders = orders.filter(function (o) {
    const status = String(o.status || '').toLowerCase().replace(/[_-]/g, ' ').trim();
    return Number(o.sellerId) === Number(sellerId) &&
      String(o.sellerType || 'user').toLowerCase() === sellerType &&
      ['delivered', 'completed'].indexOf(status) !== -1;
  });
  const sold = soldOrders.reduce(function (sum, o) { return sum + Math.max(0, Number(o.quantity || 1)); }, 0);
  const context = { products: products, categories: categories, users: users, artists: artists,
    reviews: reviews, portfolio: portfolio, followers: followers };
  const name = sellerType === 'artist'
    ? String(account.userName || '')
    : [account.firstName, account.lastName].filter(function (v) { return clean_(v) !== ''; }).join(' ');
  return {
    seller: {
      userId: sellerType === 'user' ? Number(account.userId) : null,
      artistId: sellerType === 'artist' ? Number(account.artistId) : null,
      id: Number(sellerId), sellerId: Number(sellerId), sellerType: sellerType, role: sellerType,
      name: name, userName: sellerType === 'artist' ? name : '',
      profilePhotoUrl: String(account.profilePhotoUrl || ''),
      city: String(account.city || ''), state: String(account.state || ''),
      location: [account.city, account.state].filter(function (v) { return clean_(v) !== ''; }).join(', '),
      memberSince: String(account.createdAt || ''), createdAt: String(account.createdAt || ''),
      bio: String(account.bio || '')
    },
    stats: {
      listings: activeProducts.length, sold: sold, reviewCount: ratings.length,
      rating: Math.round(average * 10) / 10,
      positivePercent: ratings.length ? Math.round(positiveCount * 100 / ratings.length) : 0,
      followers: sellerType === 'artist' ? followers.filter(function (f) {
        return Number(f.artistId) === Number(sellerId);
      }).length : null
    },
    products: activeProducts.slice(0, 40).map(function (p) { return productPublic_(p, context); })
  };
}


function productForCheckout_(id) {
  const row = find_('Products', 'productId', id);
  if (!row) throw apiError_(404, 'Product not found.');
  if (String(row.status || '').toLowerCase() !== 'published' ||
      Number(row.availableQuantity || 0) <= 0) {
    throw apiError_(400, 'This product is no longer available.');
  }
  return productPublic_(row);
}

function product_(id) {
  let row = find_('Products', 'productId', id);
  if (!row) throw apiError_(404, 'Product not found.');

  update_('Products', 'productId', id, {
    views: Number(row.views || 0) + 1,
    updatedAt: now_()
  });

  row = find_('Products', 'productId', id);
  const result = productPublic_(row);
  result.reviews = productReviews_(id);

  return result;
}

// Product delivery responsibility is separate from the order's standard/express speed.
// Reuse the existing Products.deliveryMethod sheet column for compatibility.
function normalizeProductDeliveryMethod_(value, strict) {
  const raw = String(value || '').trim().toLowerCase().replace(/[_-]+/g, ' ');
  if (!raw || raw === 'ecoloop delivery' || raw === 'ecoloop managed delivery' ||
      raw === 'managed delivery' || raw === 'buyer pays' || raw === 'standard' ||
      raw === 'express' || raw === 'self delivery') {
    return 'EcoLoop-Managed Delivery';
  }
  if (raw === 'free' || raw === 'free delivery' || raw === 'seller pays' ||
      raw === 'seller paid delivery') {
    return 'Free Delivery';
  }
  if (strict) {
    throw apiError_(400, 'Choose Free Delivery or EcoLoop-Managed Delivery.');
  }
  return 'EcoLoop-Managed Delivery';
}

function createProduct_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['title', 'description', 'categoryId', 'listingType', 'condition', 'price', 'quantity']);

  const category = find_('Categories', 'categoryId', Number(b.categoryId));
  if (!category || String(category.status) !== 'active') {
    throw apiError_(400, 'Invalid category.');
  }

  const listingType = String(b.listingType).toLowerCase();
  if (listingType !== 'c2c' && listingType !== 'b2c') {
    throw apiError_(400, 'listingType must be c2c or b2c.');
  }

  const price = Number(b.price);
  const quantity = Number(b.quantity);

  if (price < 0 || quantity <= 0) {
    throw apiError_(400, 'Invalid price or quantity.');
  }

  const id = nextId_('Products', 'productId');
  const imageUrls = saveImages_(b.imageBase64 || [], 'product_' + id, CONFIG.PRODUCT_FOLDER);
  const timestamp = now_();

  append_('Products', {
    productId: id,
    sellerId: auth.accountId,
    sellerType: auth.accountType,
    title: clean_(b.title),
    description: clean_(b.description),
    categoryId: Number(b.categoryId),
    listingType: listingType,
    condition: String(b.condition).toLowerCase(),
    price: price,
    quantity: quantity,
    availableQuantity: quantity,
    imageUrls: JSON.stringify(imageUrls),
    deliveryMethod: normalizeProductDeliveryMethod_(b.deliveryMethod, true),
    status: b.status || 'published',
    views: 0,
    wishlistCount: 0,
    salesCount: 0,
    createdAt: timestamp,
    updatedAt: timestamp
  });

  return productPublic_(find_('Products', 'productId', id));
}

function updateProduct_(token, id, b) {
  const auth = requireAuth_(token);
  const row = find_('Products', 'productId', id);
  ownerProduct_(row, auth);

  const updates = {};
  ['title', 'description', 'categoryId', 'listingType', 'condition', 'price', 'quantity', 'availableQuantity', 'status'].forEach(function (field) {
    if (b[field] !== undefined) updates[field] = b[field];
  });
  if (b.deliveryMethod !== undefined) {
    updates.deliveryMethod = normalizeProductDeliveryMethod_(b.deliveryMethod, true);
  }

  // Preserve sold stock: availableQuantity cannot exceed total quantity.
  const nextTotal = b.quantity !== undefined ? Number(b.quantity) : Number(row.quantity || 0);
  const nextAvailable = b.availableQuantity !== undefined
    ? Number(b.availableQuantity)
    : Number(row.availableQuantity || 0);
  if (!Number.isFinite(nextTotal) || !Number.isFinite(nextAvailable) ||
      nextTotal < 0 || nextAvailable < 0 || nextAvailable > nextTotal) {
    throw apiError_(400, 'Stock values are invalid. Available stock cannot exceed total quantity.');
  }

  // Only retain image URLs that were already attached to this product. This lets
  // the seller remove images safely without allowing arbitrary external URLs.
  if (Array.isArray(b.imageUrls) || (Array.isArray(b.imageBase64) && b.imageBase64.length)) {
    const existingUrls = jsonArray_(row.imageUrls).map(publicDriveImageUrl_);
    const requestedUrls = Array.isArray(b.imageUrls) ? b.imageUrls : existingUrls;
    const retainedUrls = requestedUrls
      .map(function (url) { return String(url || '').trim(); })
      .filter(function (url) { return existingUrls.indexOf(url) !== -1; });
    const addedUrls = Array.isArray(b.imageBase64) && b.imageBase64.length
      ? saveImages_(b.imageBase64, 'product_' + id, CONFIG.PRODUCT_FOLDER)
      : [];
    const combined = retainedUrls.concat(addedUrls).slice(0, 5);
    updates.imageUrls = JSON.stringify(combined);
  }

  updates.updatedAt = now_();
  update_('Products', 'productId', id, updates);

  const updatedProduct = find_('Products', 'productId', id);
  const previousAvailable = Number(row.availableQuantity || 0);
  const currentAvailable = Number(updatedProduct && updatedProduct.availableQuantity || 0);
  notifyProductStockState_(updatedProduct, previousAvailable, currentAvailable, false);
  if (previousAvailable <= 0 && currentAvailable > 0 &&
      String(updatedProduct.status || '').toLowerCase() === 'published') {
    notifyWishlistUsersBackInStock_(updatedProduct);
  }

  return productPublic_(updatedProduct);
}

function deleteProduct_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Products', 'productId', id);
  ownerProduct_(row, auth);

  update_('Products', 'productId', id, {
    status: 'archived',
    updatedAt: now_()
  });

  return { deleted: true, productId: id };
}

// Preload the related sheets once for product cards. Reusing this context in
// wishlist, cart, and My Listings avoids the old N+1 pattern where each product
// card reread several entire Google Sheets. No response fields are changed.
function productContext_(products) {
  return {
    products: Array.isArray(products) ? products : getRows_('Products'),
    categories: getRows_('Categories'),
    users: getRows_('Users'),
    artists: getRows_('Artists'),
    reviews: getRows_('Reviews'),
    portfolio: getRows_('Portfolio'),
    followers: getRows_('Followers')
  };
}

function myProducts_(token) {
  const auth = requireAuth_(token);
  const accountProducts = getRows_('Products')
    .filter(function (row) {
      return Number(row.sellerId) === auth.accountId &&
        String(row.sellerType || 'user').trim().toLowerCase() ===
          String(auth.accountType || 'user').trim().toLowerCase();
    })
    .sort(function (a, b) {
      return parseIstDate_(b.createdAt).getTime() -
        parseIstDate_(a.createdAt).getTime();
    });

  if (!accountProducts.length) return [];
  const context = productContext_(accountProducts);
  return accountProducts.map(function (row) {
    return productPublic_(row, context);
  });
}

function productStatus_(token, id, b) {
  const auth = requireAuth_(token);
  const row = find_('Products', 'productId', id);
  ownerProduct_(row, auth);

  const allowed = ['draft', 'published', 'out_of_stock', 'sold', 'archived'];
  if (allowed.indexOf(String(b.status)) === -1) {
    throw apiError_(400, 'Invalid product status.');
  }

  update_('Products', 'productId', id, {
    status: b.status,
    updatedAt: now_()
  });

  const updatedProduct = find_('Products', 'productId', id);
  if (String(b.status).toLowerCase() === 'out_of_stock') {
    notifyProductStockState_(updatedProduct, Math.max(1, Number(row.availableQuantity || 0)), 0, false);
  } else if (String(row.status || '').toLowerCase() === 'out_of_stock' &&
      String(b.status).toLowerCase() === 'published' &&
      Number(updatedProduct.availableQuantity || 0) > 0) {
    notifyWishlistUsersBackInStock_(updatedProduct);
  }
  return productPublic_(updatedProduct);
}

function productPublic_(row, context) {
  if (!row) return null;

  // Accept only a real preloaded data context. This also protects callers
  // from accidental extra callback arguments such as Array.map's index.
  const hasContext = !!context &&
    typeof context === 'object' &&
    !Array.isArray(context);

  const sellerType = String(row.sellerType || 'user').trim().toLowerCase();
  const products = hasContext && Array.isArray(context.products)
    ? context.products : getRows_('Products');
  const categories = hasContext && Array.isArray(context.categories)
    ? context.categories : getRows_('Categories');
  const users = hasContext && Array.isArray(context.users)
    ? context.users : getRows_('Users');
  const artists = hasContext && Array.isArray(context.artists)
    ? context.artists : getRows_('Artists');
  const reviews = hasContext && Array.isArray(context.reviews)
    ? context.reviews : getRows_('Reviews');
  const portfolio = hasContext && Array.isArray(context.portfolio)
    ? context.portfolio : getRows_('Portfolio');
  const followers = hasContext && Array.isArray(context.followers)
    ? context.followers : getRows_('Followers');

  const sellerId = Number(row.sellerId);
  const productId = Number(row.productId);
  const seller = (sellerType === 'artist' ? artists : users).find(function (item) {
    return Number(item[sellerType === 'artist' ? 'artistId' : 'userId']) === sellerId;
  }) || null;
  const category = categories.find(function (item) {
    return Number(item.categoryId) === Number(row.categoryId);
  }) || null;

  const sellerProducts = products.filter(function (p) {
    return Number(p.sellerId) === sellerId &&
      String(p.sellerType || 'user').trim().toLowerCase() === sellerType &&
      String(p.status || '').trim().toLowerCase() === 'published';
  });
  const sellerReviews = reviews.filter(function (r) {
    if (String(r.status || '').trim().toLowerCase() !== 'active') return false;
    return (sellerType === 'artist' && Number(r.artistId) === sellerId) ||
      (Number(r.sellerId) === sellerId &&
       String(r.sellerType || 'user').trim().toLowerCase() === sellerType) ||
      (Number(r.productId) === productId &&
       String(r.reviewType || 'product').trim().toLowerCase() === 'product');
  });
  const sellerRating = sellerReviews.length
    ? sellerReviews.reduce(function (sum, r) { return sum + Number(r.rating || 0); }, 0) / sellerReviews.length
    : 0;
  const sellerPhoto = seller ? String(seller.profilePhotoUrl || '') : '';
  const artistPortfolioCount = sellerType === 'artist'
    ? portfolio.filter(function (p) {
        return Number(p.artistId) === sellerId && String(p.status || '').trim().toLowerCase() === 'active';
      }).length
    : 0;
  const artistFollowerCount = sellerType === 'artist'
    ? followers.filter(function (f) { return Number(f.artistId) === sellerId; }).length
    : 0;

  return {
    productId: productId,
    sellerId: sellerId,
    sellerType: sellerType,
    sellerName: sellerType === 'artist'
      ? String(seller && seller.userName || '')
      : [seller && seller.firstName, seller && seller.lastName]
          .filter(function (v) { return String(v || '').trim(); }).join(' '),
    sellerImage: sellerPhoto,
    sellerBio: sellerType === 'artist' && seller ? String(seller.bio || '') : '',
    sellerUsername: sellerType === 'artist' && seller ? String(seller.userName || '') : '',
    sellerSpecialty: sellerType === 'artist' && seller ? String(seller.skills || '') : '',
    sellerFollowers: artistFollowerCount,
    sellerWorks: artistPortfolioCount,
    sellerListings: sellerProducts.length,
    sellerSold: sellerProducts.reduce(function (sum, p) { return sum + Number(p.salesCount || 0); }, 0),
    sellerRating: Number(sellerRating.toFixed(2)),
    sellerReviews: sellerReviews.length,
    sellerCity: seller ? String(seller.city || '') : '',
    sellerState: seller ? String(seller.state || '') : '',
    title: row.title,
    description: row.description,
    category: category ? String(category.name || '') : '',
    categoryId: Number(row.categoryId),
    listingType: row.listingType,
    condition: row.condition,
    deliveryMethod: normalizeProductDeliveryMethod_(row.deliveryMethod, false),
    price: Number(row.price || 0),
    quantity: Number(row.quantity || 0),
    availableQuantity: Number(row.availableQuantity || 0),
    imageUrls: jsonArray_(row.imageUrls).map(publicDriveImageUrl_),
    status: row.status,
    views: Number(row.views || 0),
    wishlistCount: Number(row.wishlistCount || 0),
    salesCount: Number(row.salesCount || 0),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function wishlist_(token) {
  const auth = requireAuth_(token);
  const accountType = String(auth.accountType || 'user').toLowerCase();
  const savedRows = getRows_('Wishlist').filter(function (row) {
    // Legacy rows without userType belong to users only.
    const savedType = String(row.userType || 'user').toLowerCase();
    return Number(row.userId) === Number(auth.accountId) &&
      savedType === accountType;
  });
  if (!savedRows.length) return [];

  const context = productContext_();
  const productsById = {};
  context.products.forEach(function (product) {
    productsById[String(Number(product.productId))] = product;
  });

  return savedRows.map(function (row) {
    const product = productsById[String(Number(row.productId))];
    return product ? productPublic_(product, context) : null;
  }).filter(Boolean);
}

function wishlistAdd_(token, b) {
  const auth = requireAuth_(token);
  const accountType = String(auth.accountType || 'user').toLowerCase();
  required_(b, ['productId']);

  const productId = Number(b.productId);
  if (!Number.isInteger(productId) || productId <= 0) {
    throw apiError_(400, 'A valid productId is required.');
  }

  const product = find_('Products', 'productId', productId);
  if (!product) throw apiError_(404, 'Product not found.');
  if (String(product.status || '').toLowerCase() !== 'published' ||
      Number(product.availableQuantity || 0) <= 0) {
    throw apiError_(400, 'This product is not currently available.');
  }

  const existing = getRows_('Wishlist').find(function (row) {
    const savedType = String(row.userType || 'user').toLowerCase();
    return Number(row.userId) === Number(auth.accountId) &&
      savedType === accountType &&
      Number(row.productId) === productId;
  });

  if (existing) {
    return { alreadyAdded: true, wishlistId: Number(existing.wishlistId) };
  }

  const id = nextId_('Wishlist', 'wishlistId');
  append_('Wishlist', {
    wishlistId: id,
    userId: Number(auth.accountId),
    productId: productId,
    createdAt: now_(),
    userType: accountType
  });

  const previousWishlistCount = Number(product.wishlistCount || 0);
  const nextWishlistCount = previousWishlistCount + 1;
  update_('Products', 'productId', productId, {
    wishlistCount: nextWishlistCount,
    updatedAt: now_()
  });

  const milestones = [10, 50, 100, 1000];
  if (milestones.indexOf(nextWishlistCount) !== -1) {
    const sellerType = String(product.sellerType || 'user').toLowerCase();
    addNotificationOnce_(
      Number(product.sellerId),
      sellerType,
      'Wishlist milestone reached!',
      String(product.title || 'Your listing') + ' has reached ' +
        nextWishlistCount + ' wishlist saves.',
      'wishlist_' + nextWishlistCount,
      productId
    );
  }

  return { added: true, wishlistId: id };
}

function wishlistRemove_(token, productId) {
  const auth = requireAuth_(token);
  const accountType = String(auth.accountType || 'user').toLowerCase();
  const id = Number(productId);
  if (!Number.isInteger(id) || id <= 0) {
    throw apiError_(400, 'A valid productId is required.');
  }

  const row = getRows_('Wishlist').find(function (item) {
    const savedType = String(item.userType || 'user').toLowerCase();
    return Number(item.userId) === Number(auth.accountId) &&
      savedType === accountType &&
      Number(item.productId) === id;
  });

  if (row) {
    delete_('Wishlist', 'wishlistId', Number(row.wishlistId));
    const product = find_('Products', 'productId', id);
    if (product) {
      update_('Products', 'productId', id, {
        wishlistCount: Math.max(0, Number(product.wishlistCount || 0) - 1),
        updatedAt: now_()
      });
    }
  }

  return { removed: true, productId: id };
}

function createOrder_(token, b) {
  const result = createOrdersInternal_(token, {
    items: [{ productId: b.productId, quantity: b.quantity }],
    shippingAddress: b.shippingAddress,
    paymentMethod: b.paymentMethod || 'cod',
    deliveryMethod: b.deliveryMethod || 'standard'
  }, false);
  return { order: result.orders[0], payment: result.payments[0] };
}

function createOrdersBatch_(token, b) {
  // Cart checkout clears unsaved cart rows only when the client explicitly
  // marks this as a cart-originated checkout. Buy Now must preserve the cart.
  return createOrdersInternal_(token, b, b.clearCartAfterSuccess !== false);
}

// Canonical checkout pricing rules. All checkout clients mirror these formulas,
// but this server calculation is authoritative and uses current sheet prices.
// Fees and tax are rounded per product/order line, not on the basket aggregate.
function calculatePlatformFeeForOrderLine_(lineSubtotal) {
  const amount = Math.max(0, Number(lineSubtotal) || 0);
  return Math.round(amount * 0.04);
}

function calculateTaxForPlatformFee_(platformFee) {
  const amount = Math.max(0, Number(platformFee) || 0);
  return Math.round(amount * 0.18);
}

function createOrdersInternal_(token, b, clearCartAfterSuccess) {
  const auth = requireAuth_(token);
  const orderLock = LockService.getScriptLock();
  orderLock.waitLock(10000);
  try {
  const requestId = String(b.requestId || '').trim().slice(0, 80);
  const cacheKey = requestId
    ? 'orderBatch_' + auth.accountType + '_' + auth.accountId + '_' + requestId
    : '';
  if (cacheKey) {
    try {
      const cached = CacheService.getScriptCache().get(cacheKey);
      if (cached) return JSON.parse(cached);
    } catch (cacheReadError) {
      console.error('Checkout idempotency cache read failed: ' + cacheReadError);
    }
  }
  required_(b, ['items', 'shippingAddress']);
  if (!Array.isArray(b.items) || b.items.length === 0) {
    throw apiError_(400, 'Add at least one item to your cart.');
  }
  const paymentMethod = String(b.paymentMethod || 'cod').toLowerCase();
  if (paymentMethod !== 'cod' && paymentMethod !== 'razorpay') {
    throw apiError_(400, 'Unsupported payment method. Choose Cash on Delivery or Razorpay.');
  }
  if (paymentMethod === 'razorpay') razorpayConfig_();
  const deliveryMethodValue = String(b.deliveryMethod || 'standard').toLowerCase();
  const deliveryMethod = deliveryMethodValue.indexOf('express') !== -1 ? 'express' : 'standard';

  const shippingAddress = normalizeShippingAddress_(auth, b.shippingAddress);
  const merged = {};
  b.items.forEach(function (item) {
    const productId = Number(item && item.productId);
    const quantity = Number(item && item.quantity);
    if (!Number.isInteger(productId) || productId <= 0 || !Number.isInteger(quantity) || quantity <= 0) {
      throw apiError_(400, 'Every cart item needs a valid product ID and positive integer quantity.');
    }
    const key = String(productId);
    merged[key] = (merged[key] || 0) + quantity;
  });

  // Validate the complete basket against current sheet data before writing any orders.
  // Delivery is charged once per unique seller per checkout, not once per product.
  // A seller is free for this checkout only when all selected products from that
  // seller explicitly use Free Delivery. Otherwise one seller-level charge applies.
  const sellerHasManagedDelivery = {};
  Object.keys(merged).forEach(function (key) {
    const product = find_('Products', 'productId', Number(key));
    if (!product) return;
    const sellerKey = String(product.sellerType || 'user').toLowerCase() + ':' + String(product.sellerId);
    const productDelivery = normalizeProductDeliveryMethod_(product.deliveryMethod, false);
    if (productDelivery !== 'Free Delivery') sellerHasManagedDelivery[sellerKey] = true;
    else if (sellerHasManagedDelivery[sellerKey] === undefined) sellerHasManagedDelivery[sellerKey] = false;
  });
  const chargedSellerKeys = {};
  const prepared = Object.keys(merged).map(function (key) {
    const product = find_('Products', 'productId', Number(key));
    const quantity = merged[key];
    if (!product || String(product.status) !== 'published') {
      throw apiError_(404, 'A product in your cart is no longer available. Refresh your cart.');
    }
    if (quantity > Number(product.availableQuantity || 0)) {
      throw apiError_(400, 'Requested quantity is unavailable for ' + String(product.title || 'a product') + '.');
    }
    if (Number(product.sellerId) === auth.accountId && String(product.sellerType || 'user') === auth.accountType) {
      throw apiError_(400, 'You cannot buy your own product: ' + String(product.title || 'product') + '.');
    }
    const subtotal = quantity * Number(product.price || 0);
    const platformFee = calculatePlatformFeeForOrderLine_(subtotal);
    const taxAmount = calculateTaxForPlatformFee_(platformFee);
    const buyerCity = String(shippingAddress.city || '').trim().toLowerCase();
    const seller = String((String(product.sellerType || 'user').toLowerCase() === 'artist'
      ? (find_('Artists', 'artistId', Number(product.sellerId)) || {}).city
      : (find_('Users', 'userId', Number(product.sellerId)) || {}).city) || '').trim().toLowerCase();
    const sellerKey = String(product.sellerType || 'user').toLowerCase() + ':' + String(product.sellerId);
    let deliveryCharge = 0;
    const productDeliveryMethod = normalizeProductDeliveryMethod_(product.deliveryMethod, false);
    if (!chargedSellerKeys[sellerKey]) {
      if (sellerHasManagedDelivery[sellerKey] === false) {
        // All selected products from this seller are Free Delivery.
        chargedSellerKeys[sellerKey] = true;
      } else if (productDeliveryMethod !== 'Free Delivery') {
        // Attach the single seller-level charge to the first managed-delivery line.
        chargedSellerKeys[sellerKey] = true;
        if (buyerCity && seller) {
          const differentCity = buyerCity !== seller;
          if (deliveryMethod === 'express') {
            deliveryCharge = differentCity ? 99 : 69;
          } else {
            deliveryCharge = differentCity ? 59 : 40;
          }
        }
      }
    }
    return { product: product, quantity: quantity, subtotal: subtotal, platformFee: platformFee,
      taxAmount: taxAmount, deliveryCharge: deliveryCharge, deliveryMethod: deliveryMethod,
      total: subtotal + platformFee + taxAmount + deliveryCharge };
  });

  // Coupons are validated on the server so a client cannot choose an arbitrary discount.
  const couponCode = String(b.couponCode || '').trim().toUpperCase();
  let remainingDiscount = 0;
  if (couponCode) {
    const basketSubtotal = prepared.reduce(function (sum, entry) { return sum + entry.subtotal; }, 0);
    if (couponCode === 'ECO100') {
      if (basketSubtotal < 1599) throw apiError_(400, 'ECO100 requires a subtotal of at least ₹1,599.');
      remainingDiscount = 100;
    } else if (couponCode === 'LOOP50') {
      if (basketSubtotal < 999) throw apiError_(400, 'LOOP50 requires a subtotal of at least ₹999.');
      remainingDiscount = 50;
    } else if (couponCode === 'RECYCLE20') {
      if (basketSubtotal < 499) throw apiError_(400, 'RECYCLE20 requires a subtotal of at least ₹499.');
      remainingDiscount = 20;
    } else {
      throw apiError_(400, 'This coupon code is not valid.');
    }
    remainingDiscount = Math.min(remainingDiscount, basketSubtotal);
    // Spread the discount across order lines without allowing any line total to go below zero.
    prepared.forEach(function (entry) {
      if (remainingDiscount <= 0) return;
      const lineDiscount = Math.min(remainingDiscount, entry.subtotal);
      entry.couponCode = couponCode;
      entry.couponDiscount = lineDiscount;
      entry.total -= lineDiscount;
      remainingDiscount -= lineDiscount;
    });
  }

  const createdOrders = [];
  const createdPayments = [];
  try {
    prepared.forEach(function (entry) {
      const product = entry.product;
      const orderId = nextIdUnlocked_('Orders', 'orderId');
      const timestamp = now_();
      append_('Orders', {
        orderId: orderId,
        buyerId: auth.accountId,
        buyerType: auth.accountType,
        sellerId: Number(product.sellerId),
        sellerType: String(product.sellerType || 'user'),
        productId: Number(product.productId),
        quantity: entry.quantity,
        unitPrice: Number(product.price || 0),
        subtotal: entry.subtotal,
        platformFee: entry.platformFee,
        taxAmount: entry.taxAmount,
        deliveryCharge: entry.deliveryCharge,
        deliveryMethod: entry.deliveryMethod,
        totalAmount: entry.total,
        couponCode: entry.couponCode || '',
        couponDiscount: entry.couponDiscount || 0,
        shippingAddress: JSON.stringify(shippingAddress),
        status: 'pending',
        paymentStatus: 'pending',
        createdAt: timestamp,
        updatedAt: timestamp,
        stockReserved: true
      });
      const order = find_('Orders', 'orderId', orderId);
      createdOrders.push(order);

      // Reserve stock at order creation, including Cash on Delivery orders.
      reduceStock_(order);

      const paymentId = nextIdUnlocked_('Payments', 'paymentId');
      const payment = createPaymentInternal_(
        auth.accountId,
        Number(product.sellerId),
        orderId,
        entry.total,
        paymentMethod,
        auth.accountType,
        String(product.sellerType || 'user'),
        paymentId
      );
      createdPayments.push(payment);
    });

    if (clearCartAfterSuccess && paymentMethod === 'cod') cartClearForAccount_(auth);
  } catch (error) {
    // Roll back any order rows and stock reservations created in this batch.
    createdOrders.forEach(function (order) {
      try {
        restoreStock_(order);
        getRows_('Payments').filter(function (payment) {
          return Number(payment.orderId) === Number(order.orderId);
        }).forEach(function (payment) { delete_('Payments', 'paymentId', Number(payment.paymentId)); });
        delete_('Orders', 'orderId', Number(order.orderId));
      } catch (rollbackError) {
        console.error('Order rollback failed for ' + order.orderId + ': ' + rollbackError);
      }
    });
    throw error;
  }

  // Notifications are best-effort: a notification-sheet issue must not make a
  // committed order look failed, which could cause duplicate orders on retry.
  createdOrders.forEach(function (created) {
    try {
      const order = find_('Orders', 'orderId', Number(created.orderId));
      if (!order) return;
      const product = find_('Products', 'productId', Number(order.productId));
      const productTitle = String(product && product.title || 'your item');
      addNotification_(
        Number(order.sellerId),
        'You received a new order',
        productTitle + ' was ordered. Open Selling Orders to review the order.',
        'new_order', Number(order.orderId), String(order.sellerType || 'user'), true
      );
      addNotification_(
        Number(order.buyerId),
        'Order placed successfully',
        'Your order for ' + productTitle + ' has been placed.',
        'order', Number(order.orderId), String(order.buyerType || 'user'), true
      );
      const currentProduct = find_('Products', 'productId', Number(order.productId));
      if (currentProduct && Number(currentProduct.availableQuantity || 0) <= 0) {
        notifyProductStockState_(currentProduct, 1, 0, true);
      } else if (currentProduct && Number(currentProduct.availableQuantity || 0) <= 3) {
        notifyProductStockState_(currentProduct, 4, Number(currentProduct.availableQuantity || 0), true);
      }
    } catch (notificationError) {
      console.error('Order notification failed for ' + created.orderId + ': ' + notificationError);
    }
  });

  const publicOrders = createdOrders.map(function (row) {
    return orderPublic_(find_('Orders', 'orderId', Number(row.orderId)));
  });
  const result = {
    orders: publicOrders,
    payments: createdPayments,
    totalAmount: publicOrders.reduce(function (sum, order) { return sum + Number(order.totalAmount || 0); }, 0),
    itemCount: publicOrders.reduce(function (sum, order) { return sum + Number(order.quantity || 0); }, 0)
  };
  if (cacheKey) {
    try {
      CacheService.getScriptCache().put(cacheKey, JSON.stringify(result), 21600);
    } catch (cacheWriteError) {
      console.error('Checkout idempotency cache write failed: ' + cacheWriteError);
    }
  }
  return result;
  } finally {
    orderLock.releaseLock();
  }
}

function normalizeShippingAddress_(auth, raw) {
  let address = raw;
  if (typeof address === 'string') {
    try { address = JSON.parse(address); } catch (_) { address = { addressLine: address }; }
  }
  if (!address || typeof address !== 'object' || Array.isArray(address)) {
    throw apiError_(400, 'A valid delivery address is required.');
  }
  if (address.addressId !== undefined && String(address.addressId).trim() !== '') {
    const saved = find_('Addresses', 'addressId', Number(address.addressId));
    if (!saved || Number(saved.ownerId) !== auth.accountId || String(saved.ownerType) !== auth.accountType) {
      throw apiError_(403, 'The selected delivery address does not belong to this account.');
    }
    address = addressPublic_(saved);
  }
  required_(address, ['name', 'phone', 'addressLine', 'city', 'state', 'pincode']);
  return {
    addressId: address.addressId || '',
    label: clean_(address.label || 'Delivery'),
    name: clean_(address.name),
    phone: clean_(address.phone),
    addressLine: clean_(address.addressLine),
    area: clean_(address.area || ''),
    city: clean_(address.city),
    state: clean_(address.state),
    pincode: clean_(address.pincode)
  };
}

function cart_(token) {
  const auth = requireAuth_(token);
  const cartRows = getRows_('Cart').filter(function (row) {
    return Number(row.userId) === auth.accountId && String(row.userType || 'user') === auth.accountType;
  });
  if (!cartRows.length) return [];

  const context = productContext_();
  const productsById = {};
  context.products.forEach(function (product) {
    productsById[String(Number(product.productId))] = product;
  });

  return cartRows.map(function (row) {
    const product = productsById[String(Number(row.productId))];
    if (!product) return null;
    const result = productPublic_(product, context);
    result.cartItemId = Number(row.cartItemId);
    result.quantity = Number(row.quantity || 1);
    result.isSavedForLater = String(row.isSavedForLater) === 'true' || String(row.isSavedForLater) === '1';
    return result;
  }).filter(Boolean);
}

function cartAdd_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['productId', 'quantity']);
  const productId = Number(b.productId);
  const quantity = Number(b.quantity);
  const product = find_('Products', 'productId', productId);
  if (!product || String(product.status) !== 'published') throw apiError_(404, 'Product is not available.');
  if (!Number.isInteger(quantity) || quantity < 1) throw apiError_(400, 'Quantity must be a positive integer.');
  if (Number(product.sellerId) === auth.accountId && String(product.sellerType || 'user') === auth.accountType) throw apiError_(400, 'You cannot add your own product to the cart.');
  const existing = getRows_('Cart').find(function (row) {
    return Number(row.userId) === auth.accountId && String(row.userType || 'user') === auth.accountType && Number(row.productId) === productId;
  });
  const existingQuantity = existing ? Number(existing.quantity || 0) : 0;
  const nextQuantity = existing && (String(existing.isSavedForLater) === 'true' || String(existing.isSavedForLater) === '1')
    ? Math.max(existingQuantity, quantity)
    : existingQuantity + quantity;
  if (nextQuantity > Number(product.availableQuantity || 0)) throw apiError_(400, 'Requested quantity exceeds current stock.');
  if (existing) {
    update_('Cart', 'cartItemId', Number(existing.cartItemId), { quantity: nextQuantity, isSavedForLater: false, updatedAt: now_() });
    return { item: cartItemPublic_(find_('Cart', 'cartItemId', Number(existing.cartItemId))), added: false };
  }
  const id = nextId_('Cart', 'cartItemId');
  const timestamp = now_();
  append_('Cart', { cartItemId: id, userId: auth.accountId, userType: auth.accountType, productId: productId, quantity: quantity, isSavedForLater: false, createdAt: timestamp, updatedAt: timestamp });
  return { item: cartItemPublic_(find_('Cart', 'cartItemId', id)), added: true };
}

function cartItemPublic_(row) {
  if (!row) return null;
  const product = find_('Products', 'productId', Number(row.productId));
  if (!product) return null;
  const result = productPublic_(product);
  result.cartItemId = Number(row.cartItemId);
  result.quantity = Number(row.quantity || 1);
  result.isSavedForLater = String(row.isSavedForLater) === 'true' || String(row.isSavedForLater) === '1';
  return result;
}

function cartSetQuantity_(token, productId, b) {
  const auth = requireAuth_(token);
  required_(b, ['quantity']);
  const quantity = Number(b.quantity);
  const row = getRows_('Cart').find(function (item) {
    return Number(item.userId) === auth.accountId && String(item.userType || 'user') === auth.accountType && Number(item.productId) === productId;
  });
  if (!row) throw apiError_(404, 'Cart item not found.');
  const product = find_('Products', 'productId', productId);
  if (!product || String(product.status) !== 'published') throw apiError_(404, 'Product is no longer available.');
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > Number(product.availableQuantity || 0)) throw apiError_(400, 'Requested quantity is unavailable.');
  update_('Cart', 'cartItemId', Number(row.cartItemId), { quantity: quantity, updatedAt: now_() });
  return cartItemPublic_(find_('Cart', 'cartItemId', Number(row.cartItemId)));
}

function cartSaved_(token, productId, b) {
  const auth = requireAuth_(token);
  const row = getRows_('Cart').find(function (item) {
    return Number(item.userId) === auth.accountId && String(item.userType || 'user') === auth.accountType && Number(item.productId) === productId;
  });
  if (!row) throw apiError_(404, 'Cart item not found.');
  const saved = String(b.isSavedForLater) === 'true' || String(b.isSavedForLater) === '1';
  if (!saved) {
    const product = find_('Products', 'productId', productId);
    if (!product || String(product.status || '').toLowerCase() !== 'published') {
      throw apiError_(400, 'This product is no longer available to move back to your cart.');
    }
    if (Number(row.quantity || 1) > Number(product.availableQuantity || 0)) {
      throw apiError_(400, 'The saved quantity is no longer available. Remove it or update the quantity.');
    }
  }
  update_('Cart', 'cartItemId', Number(row.cartItemId), { isSavedForLater: saved, updatedAt: now_() });
  return cartItemPublic_(find_('Cart', 'cartItemId', Number(row.cartItemId)));
}

function cartRemove_(token, productId) {
  const auth = requireAuth_(token);
  getRows_('Cart').filter(function (row) {
    return Number(row.userId) === auth.accountId && String(row.userType || 'user') === auth.accountType && Number(row.productId) === productId;
  }).forEach(function (row) { delete_('Cart', 'cartItemId', Number(row.cartItemId)); });
  return { removed: true, productId: productId };
}

function cartClear_(token) {
  const auth = requireAuth_(token);
  return cartClearForAccount_(auth);
}

function cartClearForAccount_(auth) {
  getRows_('Cart').filter(function (row) {
    const saved = String(row.isSavedForLater) === 'true' || String(row.isSavedForLater) === '1';
    return Number(row.userId) === auth.accountId && String(row.userType || 'user') === auth.accountType && !saved;
  }).forEach(function (row) { delete_('Cart', 'cartItemId', Number(row.cartItemId)); });
  return { cleared: true };
}

function orders_(token) {
  const auth = requireAuth_(token);
  // Bulk-load related sheets once. The previous map(orderPublic_) caused
  // repeated Products/Users/Artists sheet reads for every order (N+1 reads).
  const allOrders = getRows_('Orders');
  const products = getRows_('Products');
  const users = getRows_('Users');
  const artists = getRows_('Artists');
  const payments = getRows_('Payments');
  const context = { products: products, users: users, artists: artists, payments: payments };

  return allOrders
    .filter(function (row) {
      return Number(row.buyerId) === auth.accountId && String(row.buyerType || 'user').toLowerCase() === String(auth.accountType).toLowerCase();
    })
    .sort(function (a, b) {
      return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
    })
    .map(function (row) { return orderPublic_(row, context); });
}

function order_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Orders', 'orderId', id);
  if (!row) throw apiError_(404, 'Order not found.');

  const isBuyer = Number(row.buyerId) === auth.accountId && String(row.buyerType || 'user') === auth.accountType;
  const isUserSeller = auth.accountType === 'user' && String(row.sellerType) === 'user' && Number(row.sellerId) === auth.accountId;
  const isArtist = auth.accountType === 'artist' && String(row.sellerType) === 'artist' && Number(row.sellerId) === auth.accountId;

  if (!isBuyer && !isUserSeller && !isArtist) throw apiError_(403, 'Access denied.');

  return orderPublic_(row);
}

function cancelPendingPayments_(orderId) {
  getRows_('Payments').filter(function (payment) {
    return Number(payment.orderId) === Number(orderId) && String(payment.status) === 'pending';
  }).forEach(function (payment) {
    update_('Payments', 'paymentId', Number(payment.paymentId), { status: 'cancelled' });
  });
}

function cancelOrder_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Orders', 'orderId', id);

  if (!row ||
      Number(row.buyerId) !== auth.accountId ||
      String(row.buyerType || 'user') !== auth.accountType) {
    throw apiError_(404, 'Order not found.');
  }

  // Buyers can cancel only while the order is Pending, Confirmed, or Packed.
  // Once it moves to Shipped or any later stage, cancellation is blocked.
  const status = String(row.status || '')
    .trim()
    .toLowerCase()
    .replace(/[\\s-]+/g, '_');

  const cancellableStatuses = ['pending', 'confirmed', 'packed'];
  if (cancellableStatuses.indexOf(status) === -1) {
    throw apiError_(400, 'Order can only be cancelled before it moves beyond Packed.');
  }

  const paymentRows = getRows_('Payments').filter(function (payment) {
    return Number(payment.orderId) === Number(id);
  });

  const paidPaymentStatuses = ['paid', 'completed', 'success', 'successful', 'captured'];
  const hasPaidPayment = paidPaymentStatuses.indexOf(
    String(row.paymentStatus || '').trim().toLowerCase().replace(/[_-]+/g, ' ')
  ) !== -1 || paymentRows.some(function (payment) {
    return paidPaymentStatuses.indexOf(
      String(payment.status || '').trim().toLowerCase().replace(/[_-]+/g, ' ')
    ) !== -1;
  });

  update_('Orders', 'orderId', id, {
    status: 'cancelled',
    // This flags a refund requirement; it does not itself initiate a gateway refund.
    paymentStatus: hasPaidPayment ? 'refund_required' : 'unpaid',
    updatedAt: now_()
  });

  if (String(row.stockReserved).toLowerCase() === 'true' ||
      String(row.stockReserved) === '1') {
    restoreStock_(row);
  }

  // Cancel pending payment attempts and flag paid transactions for refund handling.
  paymentRows.forEach(function (payment) {
    const paymentStatus = String(payment.status || '').trim().toLowerCase();
    if (paymentStatus === 'pending') {
      update_('Payments', 'paymentId', Number(payment.paymentId), {
        status: 'cancelled'
      });
    } else if (paidPaymentStatuses.indexOf(paymentStatus) !== -1) {
      update_('Payments', 'paymentId', Number(payment.paymentId), {
        status: 'refund_required'
      });
    }
  });

  const product = find_('Products', 'productId', Number(row.productId));
  const productTitle = String(product && product.title || 'The item');

  addNotification_(
    Number(row.sellerId),
    'Order cancelled',
    'The buyer cancelled order #' + id + ' for ' + productTitle + '.',
    'order_cancelled',
    id,
    String(row.sellerType || 'user')
  );

  addNotification_(
    Number(row.buyerId),
    'Order cancelled',
    'Your order #' + id + ' for ' + productTitle + ' has been cancelled.',
    'order_cancelled',
    id,
    String(row.buyerType || 'user')
  );

  return orderPublic_(find_('Orders', 'orderId', id));
}

function confirmDelivery_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Orders', 'orderId', id);
  if (!row || Number(row.buyerId) !== auth.accountId || String(row.buyerType || 'user') !== auth.accountType) throw apiError_(404, 'Order not found.');

  if (['shipped', 'out_for_delivery'].indexOf(String(row.status)) === -1) {
    throw apiError_(400, 'Order is not ready for delivery confirmation.');
  }

  const codPayment = getRows_('Payments').find(function (payment) {
    return Number(payment.orderId) === Number(id) &&
      String(payment.method || '').toLowerCase() === 'cod';
  });
  const deliveredPaymentStatus = codPayment ? 'cod paid' : String(row.paymentStatus || 'pending');
  update_('Orders', 'orderId', id, {
    status: 'delivered',
    paymentStatus: deliveredPaymentStatus,
    updatedAt: now_()
  });
  if (codPayment) {
    update_('Payments', 'paymentId', Number(codPayment.paymentId), {
      status: 'paid',
      verifiedAt: now_()
    });
  }
  recordSale_(row);
  const product = find_('Products', 'productId', Number(row.productId));
  addNotification_(
    Number(row.sellerId), 'Order marked as delivered',
    'The buyer confirmed delivery for order #' + id + ' (' + String(product && product.title || 'your item') + ').',
    'order_status', id, String(row.sellerType || 'user')
  );

  if (auth.accountType === 'user') addReward_(auth.accountId, 10, 'Completed purchase', 'order', id);

  return orderPublic_(find_('Orders', 'orderId', id));
}



/**
 * Seller earnings for the currently authenticated account (regular user or artist).
 * Net earnings are calculated from the product subtotal less the platform fee.
 * Seller-side refurbishment/acquisition costs are not stored by this app, so
 * this endpoint intentionally labels net earnings as an estimate of profit.
 */
function sellingEarnings_(token) {
  const auth = requireAuth_(token);
  const sellerType = String(auth.accountType || 'user').toLowerCase();
  const allOrders = getRows_('Orders').filter(function (row) {
    return Number(row.sellerId) === Number(auth.accountId) &&
      String(row.sellerType || 'user').toLowerCase() === sellerType;
  });
  const payments = getRows_('Payments').filter(function (row) {
    return Number(row.sellerId) === Number(auth.accountId) &&
      String(row.sellerType || 'user').toLowerCase() === sellerType;
  });
  const paidOrderIds = {};
  payments.forEach(function (payment) {
    if (String(payment.status || '').toLowerCase() === 'paid') {
      paidOrderIds[String(payment.orderId)] = true;
    }
  });

  const activeOrders = allOrders.filter(function (row) {
    return String(row.status || '').toLowerCase() !== 'cancelled';
  });
  const byProduct = {};
  let grossPaid = 0;
  let platformFeesPaid = 0;
  let netPaid = 0;
  let pendingNet = 0;
  let totalUnitsSold = 0;
  let completedOrders = 0;
  let pendingOrders = 0;

  activeOrders.forEach(function (row) {
    const productId = Number(row.productId || 0);
    const product = find_('Products', 'productId', productId);
    const quantity = Number(row.quantity || 1);
    const subtotal = Number(row.subtotal || Number(row.unitPrice || 0) * quantity);
    const platformFee = Number(row.platformFee || 0);
    const net = Math.max(0, subtotal - platformFee);
    const isPaid = String(row.paymentStatus || '').toLowerCase() === 'paid' || paidOrderIds[String(row.orderId)] === true;
    const status = String(row.status || 'new_order').toLowerCase();
    const isCompleted = status === 'delivered' && isPaid;
    const key = String(productId || ('unknown-' + row.orderId));

    if (!byProduct[key]) {
      const images = product ? jsonArray_(product.imageUrls) : [];
      byProduct[key] = {
        productId: productId,
        productName: product ? String(product.title || '') : String(row.productName || ('Product #' + productId)),
        productImage: images.length ? String(images[0]) : '',
        ordersCount: 0,
        unitsSold: 0,
        grossSales: 0,
        platformFees: 0,
        netEarnings: 0,
        pendingEarnings: 0,
        completedOrders: 0,
        pendingOrders: 0,
        lastSaleAt: ''
      };
    }
    const item = byProduct[key];
    item.ordersCount += 1;
    if (isPaid) {
      item.grossSales += subtotal;
      item.platformFees += platformFee;
      item.netEarnings += net;
      item.unitsSold += quantity;
      grossPaid += subtotal;
      platformFeesPaid += platformFee;
      netPaid += net;
      totalUnitsSold += quantity;
    } else {
      item.pendingEarnings += net;
      pendingNet += net;
      item.pendingOrders += 1;
      pendingOrders += 1;
    }
    if (isCompleted) {
      item.completedOrders += 1;
      completedOrders += 1;
    }
    const saleDate = String(row.updatedAt || row.createdAt || '');
    if (saleDate && (!item.lastSaleAt || saleDate > item.lastSaleAt)) item.lastSaleAt = saleDate;
  });

  const products = Object.keys(byProduct).map(function (key) {
    const item = byProduct[key];
    Object.keys(item).forEach(function (field) {
      if (typeof item[field] === 'number') item[field] = Number(item[field].toFixed(2));
    });
    return item;
  }).sort(function (a, b) {
    return Number(b.netEarnings || 0) - Number(a.netEarnings || 0);
  });

  return {
    sellerId: Number(auth.accountId),
    sellerType: sellerType,
    currency: 'INR',
    totalGrossSales: Number(grossPaid.toFixed(2)),
    totalPlatformFees: Number(platformFeesPaid.toFixed(2)),
    totalNetEarnings: Number(netPaid.toFixed(2)),
    estimatedProfit: Number(netPaid.toFixed(2)),
    pendingEarnings: Number(pendingNet.toFixed(2)),
    completedOrders: completedOrders,
    pendingOrders: pendingOrders,
    unitsSold: totalUnitsSold,
    products: products,
    updatedAt: now_()
  };
}

function userSellingOrders_(token) {
  const auth = requireUser_(token);

  return getRows_('Orders')
    .filter(function (row) {
      return Number(row.sellerId) === auth.accountId &&
        String(row.sellerType || 'user') === 'user';
    })
    .sort(function (a, b) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    })
    .map(orderPublic_);
}

function userSellingOrderStatus_(token, id, b) {
  const auth = requireUser_(token);
  const row = find_('Orders', 'orderId', id);
  if (!row ||
      Number(row.sellerId) !== auth.accountId ||
      String(row.sellerType || 'user') !== 'user') {
    throw apiError_(404, 'Selling order not found.');
  }

  const current = String(row.status || 'new_order').toLowerCase();
  const next = String(b.status || '').trim().toLowerCase();
  const allowed = ['confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];
  if (allowed.indexOf(next) === -1) {
    throw apiError_(400, 'Invalid order status.');
  }
  if (current === 'delivered' || current === 'cancelled') {
    throw apiError_(400, 'This order is already in a final status.');
  }
  if (next === 'cancelled') {
    if (current === 'shipped' || current === 'out_for_delivery') {
      throw apiError_(400, 'A shipped order cannot be cancelled from the seller screen.');
    }
  } else {
    const progression = ['new_order', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered'];
    if (progression.indexOf(next) <= progression.indexOf(current)) {
      throw apiError_(400, 'Order status cannot move backwards.');
    }
  }

  const codPayment = next === 'delivered'
    ? getRows_('Payments').find(function (payment) {
        return Number(payment.orderId) === Number(id) &&
          String(payment.method || '').toLowerCase() === 'cod';
      })
    : null;
  const nextPaymentStatus = next === 'cancelled' && String(row.paymentStatus || 'pending') !== 'paid'
    ? 'unpaid'
    : (codPayment ? 'cod paid' : row.paymentStatus);
  update_('Orders', 'orderId', id, {
    status: next,
    updatedAt: now_(),
    paymentStatus: nextPaymentStatus
  });
  if (codPayment) {
    update_('Payments', 'paymentId', Number(codPayment.paymentId), {
      status: 'paid',
      verifiedAt: now_()
    });
  }
  if (next === 'delivered') recordSale_(row);
  if (next === 'cancelled' && (String(row.stockReserved) === 'true' || String(row.stockReserved) === '1')) restoreStock_(row);
  if (next === 'cancelled') cancelPendingPayments_(id);

  const product = find_('Products', 'productId', Number(row.productId));
  const productTitle = String(product && product.title || 'your item');
  try {
    addNotification_(
      Number(row.buyerId),
      next === 'cancelled' ? 'Order cancelled by seller' : 'Order status updated',
      next === 'cancelled'
        ? 'The seller cancelled your order #' + id + ' for ' + productTitle + '.'
        : 'Your order #' + id + ' for ' + productTitle + ' is now ' + next.replace(/_/g, ' ') + '.',
      next === 'cancelled' ? 'order_cancelled' : 'order_status',
      id, String(row.buyerType || 'user')
    );
  } catch (notificationError) {
    console.error('Order status saved, but notification failed: ' + notificationError);
  }

  return orderPublic_(find_('Orders', 'orderId', id));
}

function artistOrders_(token) {
  const auth = requireArtist_(token);

  return getRows_('Orders')
    .filter(function (row) {
      return Number(row.sellerId) === auth.accountId && String(row.sellerType || '').toLowerCase() === 'artist';
    })
    .sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    })
    .map(orderPublic_);
}

function artistOrderStatus_(token, id, b) {
  const auth = requireArtist_(token);
  const row = find_('Orders', 'orderId', id);
  if (!row || Number(row.sellerId) !== auth.accountId || String(row.sellerType || '').toLowerCase() !== 'artist') throw apiError_(404, 'Order not found.');
  if (['delivered', 'cancelled'].indexOf(String(row.status || '').toLowerCase()) !== -1) throw apiError_(400, 'This order is already in a final status.');

  const allowed = ['confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled'];
  if (allowed.indexOf(String(b.status)) === -1) {
    throw apiError_(400, 'Invalid order status.');
  }

  const nextStatus = String(b.status).toLowerCase();
  const codPayment = nextStatus === 'delivered'
    ? getRows_('Payments').find(function (payment) {
        return Number(payment.orderId) === Number(id) &&
          String(payment.method || '').toLowerCase() === 'cod';
      })
    : null;
  const nextPaymentStatus = nextStatus === 'cancelled' && String(row.paymentStatus || 'pending') !== 'paid'
    ? 'unpaid'
    : (codPayment ? 'cod paid' : row.paymentStatus);
  update_('Orders', 'orderId', id, {
    status: nextStatus,
    updatedAt: now_(),
    paymentStatus: nextPaymentStatus
  });
  if (codPayment) {
    update_('Payments', 'paymentId', Number(codPayment.paymentId), {
      status: 'paid',
      verifiedAt: now_()
    });
  }
  if (nextStatus === 'delivered') recordSale_(row);
  if (nextStatus === 'cancelled' && (String(row.stockReserved) === 'true' || String(row.stockReserved) === '1')) restoreStock_(row);
  if (nextStatus === 'cancelled') cancelPendingPayments_(id);

  const product = find_('Products', 'productId', Number(row.productId));
  const productTitle = String(product && product.title || 'your item');
  // The order update is the primary operation. A notification failure must
  // not make the client believe the order status failed after the sheet row
  // has already been updated.
  try {
    addNotification_(
      Number(row.buyerId),
      nextStatus === 'cancelled' ? 'Order cancelled by seller' : 'Order status updated',
      nextStatus === 'cancelled'
        ? 'The seller cancelled your order #' + id + ' for ' + productTitle + '.'
        : 'Your order #' + id + ' for ' + productTitle + ' is now ' + nextStatus.replace(/_/g, ' ') + '.',
      nextStatus === 'cancelled' ? 'order_cancelled' : 'order_status',
      id, String(row.buyerType || 'user')
    );
  } catch (notificationError) {
    console.error('Artist order status saved, but notification failed: ' + notificationError);
  }

  const updatedOrder = orderPublic_(find_('Orders', 'orderId', id));
  updatedOrder.statusUpdated = String(updatedOrder.status || '').toLowerCase() === nextStatus;
  return updatedOrder;
}

function orderPublic_(row, context) {
  const hasContext = !!context && typeof context === 'object';
  const products = hasContext && Array.isArray(context.products) ? context.products : getRows_('Products');
  const paymentRows = hasContext && Array.isArray(context.payments) ? context.payments : getRows_('Payments');
  const orderPayments = paymentRows.filter(function (payment) {
    return Number(payment.orderId) === Number(row.orderId);
  }).sort(function (a, b) {
    return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
  });
  const latestPayment = orderPayments.length ? orderPayments[0] : null;
  const users = hasContext && Array.isArray(context.users) ? context.users : getRows_('Users');
  const artists = hasContext && Array.isArray(context.artists) ? context.artists : getRows_('Artists');
  const product = products.find(function (p) { return Number(p.productId) === Number(row.productId); }) || null;
  const buyerType = String(row.buyerType || 'user').toLowerCase();
  const sellerType = String(row.sellerType || 'user').toLowerCase();
  const buyerRows = buyerType === 'artist' ? artists : users;
  const sellerRows = sellerType === 'artist' ? artists : users;
  const buyer = buyerRows.find(function (item) { return Number(item[buyerType === 'artist' ? 'artistId' : 'userId']) === Number(row.buyerId); }) || null;
  const seller = sellerRows.find(function (item) { return Number(item[sellerType === 'artist' ? 'artistId' : 'userId']) === Number(row.sellerId); }) || null;
  const buyerName = buyerType === 'artist'
    ? String(buyer && buyer.userName || '')
    : (buyer ? [buyer.firstName, buyer.lastName].filter(function (part) { return String(part || '').trim(); }).join(' ') : '');
  const sellerName = sellerType === 'artist'
    ? String(seller && seller.userName || '')
    : (seller ? [seller.firstName, seller.lastName].filter(function (part) { return String(part || '').trim(); }).join(' ') : '');
  const images = product ? jsonArray_(product.imageUrls) : [];
  const sellerPhoto = seller ? String(seller.profilePhotoUrl || seller.photoUrl || '') : '';
  const productImage = images.length ? publicDriveImageUrl_(String(images[0])) : '';
  return {
    orderId: Number(row.orderId),
    productName: product ? String(product.title || '') : '',
    productTitle: product ? String(product.title || '') : '',
    productImage: productImage,
    productImageUrl: productImage,
    imageUrls: images.map(function (image) { return publicDriveImageUrl_(String(image)); }),
    icon: '',
    buyerName: buyerName,
    buyerId: Number(row.buyerId),
    buyerType: buyerType,
    // Contact/profile fields are sourced from the matching Users or Artists row.
    // These are included only in order responses for the authenticated buyer/seller.
    buyerEmail: buyer ? String(buyer.email || buyer.emailAddress || '') : '',
    buyerPhone: buyer ? String(buyer.phone || buyer.mobile || buyer.phoneNumber || '') : '',
    buyerProfileImage: buyer ? publicDriveImageUrl_(String(buyer.profilePhotoUrl || buyer.profileImageUrl || buyer.photoUrl || '')) : '',
    sellerName: sellerName,
    sellerEmail: seller ? String(seller.email || seller.emailAddress || '') : '',
    sellerImage: sellerPhoto ? publicDriveImageUrl_(sellerPhoto) : '',
    sellerProfileImage: sellerPhoto ? publicDriveImageUrl_(sellerPhoto) : '',
    sellerCity: seller ? String(seller.city || '') : '',
    sellerState: seller ? String(seller.state || '') : '',
    sellerId: Number(row.sellerId),
    sellerType: sellerType,
    productId: Number(row.productId),
    quantity: Number(row.quantity),
    unitPrice: Number(row.unitPrice),
    subtotal: Number(row.subtotal || Number(row.unitPrice || 0) * Number(row.quantity || 1)),
    platformFee: Number(row.platformFee || 0),
    taxAmount: Number(row.taxAmount || 0),
    deliveryCharge: Number(row.deliveryCharge || 0),
    deliveryMethod: String(row.deliveryMethod || 'standard'),
    totalAmount: Number(row.totalAmount),
    shippingAddress: row.shippingAddress,
    status: row.status,
    paymentStatus: row.paymentStatus,
    paymentMethod: latestPayment ? String(latestPayment.method || '') : '',
    paymentRecordStatus: latestPayment ? String(latestPayment.status || '') : '',
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function createPayment_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['orderId']);

  const order = find_('Orders', 'orderId', Number(b.orderId));
  if (!order || Number(order.buyerId) !== auth.accountId || String(order.buyerType || 'user') !== auth.accountType) throw apiError_(404, 'Order not found.');

  const requestedMethod = String(b.method || 'mock').toLowerCase();
  // Idempotency for existing-order payment retries: reuse an unpaid Razorpay
  // record instead of creating a new row on every button press.
  if (requestedMethod === 'razorpay') {
    const reusable = getRows_('Payments').filter(function (payment) {
      return Number(payment.orderId) === Number(order.orderId) &&
        Number(payment.buyerId) === Number(auth.accountId) &&
        String(payment.buyerType || 'user').toLowerCase() === String(auth.accountType || 'user').toLowerCase() &&
        String(payment.method || '').toLowerCase() === 'razorpay' &&
        String(payment.status || '').toLowerCase() === 'pending';
    }).sort(function (a, b) {
      return Number(b.paymentId || 0) - Number(a.paymentId || 0);
    });
    if (reusable.length) return paymentPublic_(reusable[0]);
  }

  return createPaymentInternal_(
    auth.accountId,
    Number(order.sellerId),
    Number(order.orderId),
    Number(order.totalAmount),
    requestedMethod,
    auth.accountType,
    String(order.sellerType || 'user')
  );
}

function createPaymentInternal_(buyerId, sellerId, orderId, amount, method, buyerType, sellerType, paymentIdOverride) {
  const id = paymentIdOverride || nextId_('Payments', 'paymentId');

  append_('Payments', {
    paymentId: id,
    orderId: orderId,
    buyerId: buyerId,
    buyerType: buyerType || 'user',
    sellerId: sellerId,
    sellerType: sellerType || 'user',
    amount: amount,
    method: method,
    gateway: String(method || '').toLowerCase() === 'cod' ? 'cash_on_delivery' :
      (String(method || '').toLowerCase() === 'razorpay' ? 'razorpay_pending' : 'unconfigured'),
    gatewayOrderId: '',
    gatewayPaymentId: '',
    gatewaySignature: '',
    status: 'pending',
    createdAt: now_(),
    verifiedAt: ''
  });

  return paymentPublic_(find_('Payments', 'paymentId', id));
}

/**
 * Razorpay credentials are read only from Apps Script Script Properties.
 * Never return or log the secret.
 */
function razorpayConfig_() {
  const props = PropertiesService.getScriptProperties();
  const keyId = String(props.getProperty('RAZORPAY_KEY_ID') || '').trim();
  const keySecret = String(props.getProperty('RAZORPAY_KEY_SECRET') || '').trim();
  if (!keyId || !keySecret) {
    throw apiError_(500, 'Razorpay is not configured. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Script Properties.');
  }
  return { keyId: keyId, keySecret: keySecret };
}

function razorpayRequest_(method, endpoint, payload) {
  const config = razorpayConfig_();
  const options = {
    method: String(method || 'get').toLowerCase(),
    contentType: 'application/json',
    headers: {
      Authorization: 'Basic ' + Utilities.base64Encode(config.keyId + ':' + config.keySecret)
    },
    muteHttpExceptions: true
  };
  if (payload !== undefined && payload !== null) options.payload = JSON.stringify(payload);
  const response = UrlFetchApp.fetch('https://api.razorpay.com/v1/' + endpoint, options);
  const status = response.getResponseCode();
  let parsed = {};
  try { parsed = JSON.parse(response.getContentText() || '{}'); } catch (_) {}
  if (status < 200 || status >= 300) {
    const description = parsed && parsed.error && parsed.error.description;
    console.error('Razorpay API request failed. HTTP ' + status + '; endpoint=' + endpoint);
    throw apiError_(502, description ? 'Razorpay request failed: ' + String(description) : 'Razorpay could not process this request.');
  }
  return parsed;
}

/** Creates one Razorpay order for all pending payment rows in a checkout batch. */
function createRazorpayOrder_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['paymentIds']);
  if (!Array.isArray(b.paymentIds) || !b.paymentIds.length) {
    throw apiError_(400, 'paymentIds must contain the payment IDs returned by checkout.');
  }
  const ids = [];
  b.paymentIds.forEach(function (value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id <= 0) throw apiError_(400, 'Invalid payment ID.');
    if (ids.indexOf(id) === -1) ids.push(id);
  });
  if (!ids.length) throw apiError_(400, 'No valid payment IDs were supplied.');

  const payments = ids.map(function (id) {
    const row = find_('Payments', 'paymentId', id);
    if (!row || Number(row.buyerId) !== Number(auth.accountId) ||
        String(row.buyerType || 'user').toLowerCase() !== String(auth.accountType || 'user').toLowerCase()) {
      throw apiError_(404, 'One of the checkout payments was not found.');
    }
    if (String(row.method || '').toLowerCase() !== 'razorpay') throw apiError_(400, 'Checkout was not created for Razorpay.');
    if (String(row.status || '').toLowerCase() === 'paid') throw apiError_(409, 'A payment in this checkout is already paid.');
    if (String(row.status || '').toLowerCase() !== 'pending') throw apiError_(409, 'A payment in this checkout is not pending.');
    if (String(row.gatewayOrderId || '').trim() && String(row.gateway || '') === 'razorpay_pending') {
      return row;
    }
    return row;
  });

  const existingOrderIds = payments.map(function (p) { return String(p.gatewayOrderId || '').trim(); });
  const allSameExisting = existingOrderIds.every(function (id) { return id && id === existingOrderIds[0]; });
  if (allSameExisting && String(payments[0].gateway || '') === 'razorpay_pending') {
    const config = razorpayConfig_();
    return { keyId: config.keyId, razorpayOrderId: existingOrderIds[0], amount: Math.round(payments.reduce(function (sum, p) { return sum + Number(p.amount || 0); }, 0) * 100), currency: 'INR', paymentIds: ids };
  }

  const amountRupees = payments.reduce(function (sum, p) { return sum + Number(p.amount || 0); }, 0);
  const amountPaise = Math.round(amountRupees * 100);
  if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) throw apiError_(400, 'Checkout total is invalid.');
  const receipt = ('eco_' + auth.accountType + '_' + auth.accountId + '_' + ids.join('_')).slice(0, 40);
  const gatewayOrder = razorpayRequest_('post', 'orders', {
    amount: amountPaise,
    currency: 'INR',
    receipt: receipt,
    notes: { app: 'EcoLoop', buyerId: String(auth.accountId), buyerType: String(auth.accountType), paymentIds: ids.join(',') }
  });
  if (!gatewayOrder.id || Number(gatewayOrder.amount) !== amountPaise || String(gatewayOrder.currency) !== 'INR') {
    throw apiError_(502, 'Razorpay returned an invalid order response.');
  }
  payments.forEach(function (p) {
    update_('Payments', 'paymentId', Number(p.paymentId), {
      gateway: 'razorpay_pending', gatewayOrderId: String(gatewayOrder.id), gatewayPaymentId: '', gatewaySignature: ''
    });
  });
  const config = razorpayConfig_();
  return { keyId: config.keyId, razorpayOrderId: String(gatewayOrder.id), amount: amountPaise, currency: 'INR', paymentIds: ids };
}

/** Verify checkout signature and captured payment against the server-stored order. */
function verifyRazorpayPayment_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['paymentId', 'razorpayOrderId', 'razorpayPaymentId', 'razorpaySignature']);
  const requestedPaymentId = Number(b.paymentId);
  const gatewayOrderId = String(b.razorpayOrderId || '').trim();
  const gatewayPaymentId = String(b.razorpayPaymentId || '').trim();
  const suppliedSignature = String(b.razorpaySignature || '').trim().toLowerCase();
  if (!Number.isInteger(requestedPaymentId) || requestedPaymentId <= 0 || !gatewayOrderId || !gatewayPaymentId || !/^[a-f0-9]{64}$/.test(suppliedSignature)) {
    throw apiError_(400, 'Razorpay verification details are incomplete or invalid.');
  }
  const anchor = find_('Payments', 'paymentId', requestedPaymentId);
  if (!anchor || Number(anchor.buyerId) !== Number(auth.accountId) ||
      String(anchor.buyerType || 'user').toLowerCase() !== String(auth.accountType || 'user').toLowerCase()) {
    throw apiError_(404, 'Checkout payment not found.');
  }
  if (String(anchor.status || '').toLowerCase() === 'paid' && String(anchor.gatewayPaymentId || '') === gatewayPaymentId) {
    return { verified: true, status: 'paid', payment: paymentPublic_(anchor) };
  }
  if (String(anchor.gatewayOrderId || '') !== gatewayOrderId || String(anchor.gateway || '') !== 'razorpay_pending') {
    throw apiError_(400, 'Razorpay order does not match the server checkout record.');
  }
  const linkedPayments = getRows_('Payments').filter(function (p) {
    return String(p.gatewayOrderId || '') === gatewayOrderId &&
      Number(p.buyerId) === Number(auth.accountId) &&
      String(p.buyerType || 'user').toLowerCase() === String(auth.accountType || 'user').toLowerCase();
  });
  if (!linkedPayments.length || linkedPayments.some(function (p) { return String(p.method || '').toLowerCase() !== 'razorpay'; })) {
    throw apiError_(400, 'No valid EcoLoop checkout is linked to this Razorpay order.');
  }

  const config = razorpayConfig_();
  const expectedBytes = Utilities.computeHmacSha256Signature(gatewayOrderId + '|' + gatewayPaymentId, config.keySecret);
  const expectedSignature = expectedBytes.map(function (byte) {
    const value = (byte < 0 ? byte + 256 : byte).toString(16);
    return value.length === 1 ? '0' + value : value;
  }).join('');
  if (expectedSignature.length !== suppliedSignature.length || expectedSignature !== suppliedSignature) {
    throw apiError_(400, 'Razorpay signature verification failed. Payment has not been marked as paid.');
  }

  const gatewayPayment = razorpayRequest_('get', 'payments/' + encodeURIComponent(gatewayPaymentId));
  const expectedPaise = Math.round(linkedPayments.reduce(function (sum, p) { return sum + Number(p.amount || 0); }, 0) * 100);
  if (String(gatewayPayment.order_id || '') !== gatewayOrderId ||
      Number(gatewayPayment.amount) !== expectedPaise || String(gatewayPayment.currency || '') !== 'INR') {
    throw apiError_(400, 'Razorpay payment amount or order does not match EcoLoop checkout.');
  }
  if (String(gatewayPayment.status || '').toLowerCase() !== 'captured') {
    throw apiError_(409, 'Razorpay payment is not captured yet. Do not treat this checkout as paid.');
  }

  const verifiedAt = now_();
  linkedPayments.forEach(function (p) {
    update_('Payments', 'paymentId', Number(p.paymentId), {
      gateway: 'razorpay_verified', gatewayPaymentId: gatewayPaymentId,
      gatewaySignature: suppliedSignature, status: 'paid', verifiedAt: verifiedAt
    });
    const order = find_('Orders', 'orderId', Number(p.orderId));
    if (order) {
      update_('Orders', 'orderId', Number(order.orderId), {
        paymentStatus: 'paid', status: 'confirmed', updatedAt: verifiedAt
      });
      if (String(order.buyerType || 'user').toLowerCase() === 'user') {
        try { addReward_(Number(order.buyerId), 5, 'Successful purchase payment', 'order', Number(order.orderId)); }
        catch (rewardError) { console.error('Payment reward failed for order ' + order.orderId + ': ' + rewardError); }
      }
    }
  });
  // Clear the buyer's cart only after server-side payment verification.
  try { cartClearForAccount_(auth); } catch (cartError) { console.error('Cart clear after Razorpay payment failed: ' + cartError); }
  return {
    verified: true,
    status: 'paid',
    razorpayOrderId: gatewayOrderId,
    razorpayPaymentId: gatewayPaymentId,
    payments: linkedPayments.map(function (p) { return paymentPublic_(find_('Payments', 'paymentId', Number(p.paymentId))); }),
    orderIds: linkedPayments.map(function (p) { return Number(p.orderId); })
  };
}

function verifyPayment_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['paymentId']);

  const payment = find_('Payments', 'paymentId', Number(b.paymentId));
  if (!payment || Number(payment.buyerId) !== auth.accountId || String(payment.buyerType || 'user') !== auth.accountType) throw apiError_(404, 'Payment not found.');

  if (String(payment.status) === 'paid') return paymentPublic_(payment);
  if (String(payment.gateway || 'mock') !== 'razorpay_verified') {
    throw apiError_(400, 'This payment has no verified payment-gateway transaction. Cash on delivery remains unpaid until collection.');
  }

  update_('Payments', 'paymentId', Number(b.paymentId), {
    status: 'paid',
    verifiedAt: now_()
  });

  const order = find_('Orders', 'orderId', Number(payment.orderId));
  if (order) {
    update_('Orders', 'orderId', Number(order.orderId), {
      paymentStatus: 'paid',
      status: 'confirmed',
      updatedAt: now_()
    });

    if (auth.accountType === 'user') addReward_(auth.accountId, 5, 'Successful purchase payment', 'order', Number(order.orderId));
  }

  return paymentPublic_(find_('Payments', 'paymentId', Number(b.paymentId)));
}

function payments_(token) {
  const auth = requireAuth_(token);

  return getRows_('Payments')
    .filter(function (row) {
      return (Number(row.buyerId) === auth.accountId && String(row.buyerType || 'user') === auth.accountType) || (Number(row.sellerId) === auth.accountId && String(row.sellerType || 'user') === auth.accountType);
    })
    .map(paymentPublic_);
}

function payment_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Payments', 'paymentId', id);
  if (!row) throw apiError_(404, 'Payment not found.');

  if (!((Number(row.buyerId) === auth.accountId && String(row.buyerType || 'user') === auth.accountType) || (Number(row.sellerId) === auth.accountId && String(row.sellerType || 'user') === auth.accountType))) {
    throw apiError_(403, 'Access denied.');
  }

  return paymentPublic_(row);
}

function paymentPublic_(row) {
  return {
    paymentId: Number(row.paymentId),
    orderId: Number(row.orderId),
    buyerId: Number(row.buyerId),
    buyerType: String(row.buyerType || 'user'),
    sellerId: Number(row.sellerId),
    sellerType: String(row.sellerType || 'user'),
    amount: Number(row.amount),
    method: row.method,
    gateway: row.gateway,
    gatewayOrderId: row.gatewayOrderId,
    gatewayPaymentId: row.gatewayPaymentId,
    status: row.status,
    createdAt: row.createdAt,
    verifiedAt: row.verifiedAt
  };
}

function recordSale_(order) {
  const product = find_('Products', 'productId', Number(order.productId));
  if (!product) return;
  update_('Products', 'productId', Number(order.productId), {
    salesCount: Number(product.salesCount || 0) + Number(order.quantity || 0),
    updatedAt: now_()
  });
}

/**
 * Notify the seller when available stock crosses into low/out-of-stock state.
 * Duplicate unread alerts for the same product/state are suppressed. When an
 * order batch already owns the script lock, pass lockAlreadyHeld=true.
 */
function notifyProductStockState_(product, previousAvailable, currentAvailable, lockAlreadyHeld) {
  if (!product) return;
  const sellerId = Number(product.sellerId || 0);
  const sellerType = String(product.sellerType || 'user').toLowerCase();
  const productId = Number(product.productId || 0);
  if (!sellerId || !productId) return;

  let title = '';
  let message = '';
  let type = '';
  if (currentAvailable <= 0 && previousAvailable > 0) {
    title = 'Product is out of stock';
    message = '"' + String(product.title || 'Your product') + '" has no available stock. Update the quantity to make it available again.';
    type = 'stock_out';
  } else if (currentAvailable > 0 && currentAvailable <= 3 && previousAvailable > 3) {
    title = 'Low product stock';
    message = 'Only ' + currentAvailable + ' item' + (currentAvailable === 1 ? '' : 's') + ' left for "' + String(product.title || 'Your product') + '".';
    type = 'stock_low';
  }
  if (!type) return;

  // Suppress duplicate unread notifications for the same stock state.
  const duplicate = getRows_('Notifications').some(function (row) {
    return Number(row.userId) === sellerId &&
      String(row.userType || 'user').toLowerCase() === sellerType &&
      String(row.type || '') === type &&
      Number(row.referenceId || 0) === productId &&
      String(row.isRead).toLowerCase() !== 'true' && String(row.isRead) !== '1';
  });
  if (duplicate) return;
  addNotification_(sellerId, title, message, type, productId, sellerType, !!lockAlreadyHeld);
}

/** Notify accounts that saved a product when its stock becomes available again. */
function notifyWishlistUsersBackInStock_(product) {
  if (!product) return;
  const productId = Number(product.productId || 0);
  if (!productId) return;
  const wishlistRows = getRows_('Wishlist').filter(function (row) {
    return Number(row.productId) === productId;
  });
  wishlistRows.forEach(function (row) {
    const recipientId = Number(row.userId || 0);
    const recipientType = String(row.userType || 'user').toLowerCase() === 'artist' ? 'artist' : 'user';
    if (!recipientId || (recipientId === Number(product.sellerId) && recipientType === String(product.sellerType || 'user').toLowerCase())) return;
    const alreadyUnread = getRows_('Notifications').some(function (notification) {
      return Number(notification.userId) === recipientId &&
        String(notification.userType || 'user').toLowerCase() === recipientType &&
        String(notification.type || '') === 'back_in_stock' &&
        Number(notification.referenceId || 0) === productId &&
        String(notification.isRead).toLowerCase() !== 'true' && String(notification.isRead) !== '1';
    });
    if (alreadyUnread) return;
    try {
      addNotification_(
        recipientId, 'Back in stock',
        '"' + String(product.title || 'A saved product') + '" is available again. Check it out before it sells out.',
        'back_in_stock', productId, recipientType
      );
    } catch (notificationError) {
      console.error('Back-in-stock notification failed for product ' + productId + ': ' + notificationError);
    }
  });
}

function reduceStock_(order) {
  const product = find_('Products', 'productId', Number(order.productId));
  if (!product) return;

  const available = Math.max(0, Number(product.availableQuantity || 0) - Number(order.quantity || 0));
  update_('Products', 'productId', Number(order.productId), {
    availableQuantity: available,
    status: available <= 0 ? 'out_of_stock' : 'published',
    updatedAt: now_()
  });
}

function restoreStock_(order) {
  const product = find_('Products', 'productId', Number(order.productId));
  if (!product) return;

  const available = Number(product.availableQuantity || 0) + Number(order.quantity || 0);

  update_('Products', 'productId', Number(order.productId), {
    availableQuantity: available,
    status: 'published',
    updatedAt: now_()
  });
}


// Saved delivery addresses: every record is scoped to the authenticated account.
function addresses_(token) {
  const auth = requireAuth_(token);
  return getRows_('Addresses')
    .filter(function (row) {
      return Number(row.ownerId) === auth.accountId && String(row.ownerType) === auth.accountType;
    })
    .sort(function (a, b) {
      if (String(a.isDefault) === String(b.isDefault)) return Number(b.addressId) - Number(a.addressId);
      return String(b.isDefault) === 'true' || String(b.isDefault) === '1' ? 1 : -1;
    })
    .map(addressPublic_);
}

function createAddress_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['name', 'phone', 'addressLine', 'city', 'state', 'pincode']);
  const now = now_();
  const id = nextId_('Addresses', 'addressId');
  const isDefault = String(b.isDefault) === 'true' || String(b.isDefault) === '1';
  if (isDefault) clearDefaultAddresses_(auth);
  append_('Addresses', {
    addressId: id, ownerId: auth.accountId, ownerType: auth.accountType,
    label: clean_(b.label || 'Home'), name: clean_(b.name), phone: clean_(b.phone),
    addressLine: clean_(b.addressLine), area: clean_(b.area), city: clean_(b.city),
    state: clean_(b.state), pincode: clean_(b.pincode), isDefault: isDefault,
    createdAt: now, updatedAt: now
  });
  getRows_('Notifications').filter(function (row) {
    return Number(row.userId) === auth.accountId &&
      String(row.userType || 'user').toLowerCase() === auth.accountType &&
      String(row.type || '') === 'address_reminder' &&
      String(row.isRead).toLowerCase() !== 'true';
  }).forEach(function (row) {
    update_('Notifications', 'notificationId', Number(row.notificationId), { isRead: 'true' });
  });
  addNotification_(
    auth.accountId, 'Address saved successfully',
    'Your ' + clean_(b.label || 'Home') + ' address is ready for checkout and donation pickups.',
    'address', id, auth.accountType
  );
  return addressPublic_(find_('Addresses', 'addressId', id));
}

function updateAddress_(token, id, b) {
  const auth = requireAuth_(token);
  const row = find_('Addresses', 'addressId', id);
  if (!row || Number(row.ownerId) !== auth.accountId || String(row.ownerType) !== auth.accountType) throw apiError_(404, 'Address not found.');
  const updates = {};
  ['label','name','phone','addressLine','area','city','state','pincode'].forEach(function (key) {
    if (b[key] !== undefined) updates[key] = clean_(b[key]);
  });
  if (b.isDefault !== undefined) {
    const isDefault = String(b.isDefault) === 'true' || String(b.isDefault) === '1';
    if (isDefault) clearDefaultAddresses_(auth);
    updates.isDefault = isDefault;
  }
  updates.updatedAt = now_();
  update_('Addresses', 'addressId', id, updates);
  return addressPublic_(find_('Addresses', 'addressId', id));
}

function deleteAddress_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Addresses', 'addressId', id);
  if (!row || Number(row.ownerId) !== auth.accountId || String(row.ownerType) !== auth.accountType) throw apiError_(404, 'Address not found.');
  const wasDefault = String(row.isDefault).toLowerCase() === 'true' || String(row.isDefault) === '1';
  delete_('Addresses', 'addressId', id);
  if (wasDefault) {
    const remaining = getRows_('Addresses')
      .filter(function (address) {
        return Number(address.ownerId) === auth.accountId &&
          String(address.ownerType) === auth.accountType;
      })
      .sort(function (a, b) {
        return Number(a.addressId) - Number(b.addressId);
      });
    if (remaining.length) {
      clearDefaultAddresses_(auth);
      update_('Addresses', 'addressId', Number(remaining[0].addressId), {
        isDefault: true,
        updatedAt: now_()
      });
    }
  }
  return { deleted: true, addressId: id };
}

function clearDefaultAddresses_(auth) {
  getRows_('Addresses').forEach(function (row) {
    if (Number(row.ownerId) === auth.accountId && String(row.ownerType) === auth.accountType &&
        (String(row.isDefault) === 'true' || String(row.isDefault) === '1')) {
      update_('Addresses', 'addressId', Number(row.addressId), { isDefault: false, updatedAt: now_() });
    }
  });
}

function addressPublic_(row) {
  return {
    addressId: Number(row.addressId), ownerId: Number(row.ownerId), ownerType: String(row.ownerType),
    label: String(row.label || 'Home'), name: String(row.name || ''), phone: String(row.phone || ''),
    addressLine: String(row.addressLine || ''), area: String(row.area || ''), city: String(row.city || ''),
    state: String(row.state || ''), pincode: String(row.pincode || ''),
    isDefault: String(row.isDefault) === 'true' || String(row.isDefault) === '1',
    createdAt: row.createdAt, updatedAt: row.updatedAt
  };
}

function createDonation_(token, b) {
  const auth = requireUser_(token);
  required_(b, ['title', 'description', 'condition', 'address', 'city', 'state']);

  const id = nextId_('Donations', 'donationId');
  const images = saveImages_(b.imageBase64 || [], 'donation_' + id, CONFIG.DONATION_FOLDER);
  const timestamp = now_();

  append_('Donations', {
    donationId: id,
    userId: auth.accountId,
    title: clean_(b.title),
    description: clean_(b.description),
    categoryId: b.categoryId ? Number(b.categoryId) : '',
    condition: String(b.condition).toLowerCase(),
    imageUrls: JSON.stringify(images),
    address: clean_(b.address),
    city: clean_(b.city),
    state: clean_(b.state),
    status: 'pending',
    rewardPoints: Number(CONFIG.DONATION_REWARD_POINTS) || 50,
    rewardCredited: false,
    createdAt: timestamp,
    updatedAt: timestamp
  });


  addNotification_(
    auth.accountId, 'Donation submitted',
    'Your donation "' + clean_(b.title) + '" has been submitted and is awaiting review.',
    'donation', id, auth.accountType
  );
  return donationPublic_(find_('Donations', 'donationId', id));
}

function donations_(token) {
  const auth = requireUser_(token);

  return getRows_('Donations')
    .filter(function (row) {
      return Number(row.userId) === auth.accountId;
    })
    .sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    })
    .map(donationPublic_);
}

function donation_(token, id) {
  const auth = requireUser_(token);
  const row = find_('Donations', 'donationId', id);
  if (!row || Number(row.userId) !== auth.accountId) throw apiError_(404, 'Donation not found.');

  return donationPublic_(row);
}

function updateDonation_(token, id, b) {
  const auth = requireUser_(token);
  const row = find_('Donations', 'donationId', id);
  if (!row || Number(row.userId) !== auth.accountId) throw apiError_(404, 'Donation not found.');

  const updates = {};
  ['title', 'description', 'categoryId', 'condition', 'address', 'city', 'state'].forEach(function (field) {
    if (b[field] !== undefined) updates[field] = b[field];
  });

  if (b.imageBase64) {
    updates.imageUrls = JSON.stringify(saveImages_(b.imageBase64, 'donation_' + id, CONFIG.DONATION_FOLDER));
  }

  updates.updatedAt = now_();
  update_('Donations', 'donationId', id, updates);

  return donationPublic_(find_('Donations', 'donationId', id));
}

function donationPickup_(token, id, b) {
  const auth = requireUser_(token);
  const donation = find_('Donations', 'donationId', id);

  if (!donation || Number(donation.userId) !== auth.accountId) {
    throw apiError_(404, 'Donation not found.');
  }

  update_('Donations', 'donationId', id, {
    status: 'pickup_requested',
    updatedAt: now_()
  });

  const pickupId = nextId_('Pickups', 'pickupId');

  append_('Pickups', {
    pickupId: pickupId,
    requestType: 'donation',
    requestId: id,
    userId: auth.accountId,
    address: donation.address,
    city: donation.city,
    state: donation.state,
    preferredDate: b.preferredDate || '',
    preferredTime: b.preferredTime || '',
    status: 'requested',
    createdAt: now_(),
    updatedAt: now_()
  });

  addTracking_(pickupId, 'requested', '', 'Pickup request created.');
  addNotification_(
    auth.accountId, 'Donation pickup requested',
    'Pickup has been requested for "' + String(donation.title || 'your donation') + '".',
    'donation', pickupId, auth.accountType
  );

  return pickupPublic_(find_('Pickups', 'pickupId', pickupId));
}

function donationPublic_(row) {
  return {
    donationId: Number(row.donationId),
    userId: Number(row.userId),
    title: row.title,
    description: row.description,
    categoryId: row.categoryId === '' ? '' : Number(row.categoryId),
    condition: row.condition,
    imageUrls: jsonArray_(row.imageUrls),
    address: row.address,
    city: row.city,
    state: row.state,
    status: row.status,
    rewardPoints: Number(row.rewardPoints || 0),
    rewardCredited: String(row.rewardCredited || '').toLowerCase() === 'true',
    rewardStatus: donationRewardStatus_(row),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function pickups_(token) {
  const auth = requireUser_(token);

  return getRows_('Pickups')
    .filter(function (row) {
      return Number(row.userId) === auth.accountId;
    })
    .map(pickupPublic_);
}

function pickup_(token, id) {
  const auth = requireUser_(token);
  const row = find_('Pickups', 'pickupId', id);
  if (!row || Number(row.userId) !== auth.accountId) throw apiError_(404, 'Pickup not found.');

  const result = pickupPublic_(row);
  result.tracking = getRows_('Tracking')
    .filter(function (item) {
      return Number(item.pickupId) === id;
    })
    .sort(function (a, b) {
      return new Date(a.updatedAt) - new Date(b.updatedAt);
    });

  return result;
}

function cancelPickup_(token, id) {
  const auth = requireUser_(token);
  const row = find_('Pickups', 'pickupId', id);
  if (!row || Number(row.userId) !== auth.accountId) throw apiError_(404, 'Pickup not found.');

  if (['completed', 'cancelled', 'picked_up'].indexOf(String(row.status)) !== -1) {
    throw apiError_(400, 'Pickup cannot be cancelled.');
  }

  update_('Pickups', 'pickupId', id, {
    status: 'cancelled',
    updatedAt: now_()
  });

  addTracking_(id, 'cancelled', '', 'Pickup cancelled.');

  return pickupPublic_(find_('Pickups', 'pickupId', id));
}

function tracking_(token, pickupId) {
  const auth = requireUser_(token);
  const pickup = find_('Pickups', 'pickupId', pickupId);

  if (!pickup || Number(pickup.userId) !== auth.accountId) {
    throw apiError_(404, 'Pickup not found.');
  }

  return getRows_('Tracking')
    .filter(function (row) {
      return Number(row.pickupId) === pickupId;
    })
    .sort(function (a, b) {
      return new Date(a.updatedAt) - new Date(b.updatedAt);
    });
}

function addTracking_(pickupId, status, location, note) {
  const id = nextId_('Tracking', 'trackingId');

  append_('Tracking', {
    trackingId: id,
    pickupId: pickupId,
    status: status,
    location: location || '',
    note: note || '',
    updatedAt: now_()
  });
}

function pickupPublic_(row) {
  return {
    pickupId: Number(row.pickupId),
    requestType: row.requestType,
    requestId: Number(row.requestId),
    userId: Number(row.userId),
    address: row.address,
    city: row.city,
    state: row.state,
    preferredDate: row.preferredDate,
    preferredTime: row.preferredTime,
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function reportProduct_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['productId', 'reason']);
  const productId = Number(b.productId);
  const product = find_('Products', 'productId', productId);
  if (!product || String(product.status).toLowerCase() !== 'published') {
    throw apiError_(404, 'Product is no longer available.');
  }
  const reason = clean_(b.reason);
  const details = clean_(b.details || '');
  const id = nextId_('Reports', 'reportId');
  const timestamp = now_();
  append_('Reports', {
    reportId: id,
    userId: auth.accountId,
    reporterType: auth.accountType,
    productId: productId,
    reason: reason,
    details: details,
    status: 'pending',
    createdAt: timestamp,
    updatedAt: timestamp
  });
  addNotification_(
    Number(product.sellerId), 'Your listing was reported',
    '"' + String(product.title || 'Your listing') + '" was reported and is awaiting EcoLoop review.',
    'report', productId, String(product.sellerType || 'user')
  );
  return { reportId: id, productId: productId, status: 'pending', message: 'Report submitted for review.' };
}

function orderReviewEligible_(order) {
  if (!order) return false;
  var status = String(order.status || '').toLowerCase().replace(/_/g, ' ').trim();
  var payment = String(order.paymentStatus || order.payment || '').toLowerCase().replace(/_/g, ' ').trim();
  // Reviews are only allowed after delivery, not merely after confirmation.
  var statusAllowed = status === 'delivered';
  var paymentPaid = ['paid', 'completed', 'success', 'successful', 'captured', 'cod paid'].indexOf(payment) !== -1;
  return statusAllowed && paymentPaid;
}

function productReviewEligibility_(token, productId) {
  const auth = requireAuth_(token);
  if (!find_('Products', 'productId', productId)) throw apiError_(404, 'Product not found.');
  const reviewerType = String(auth.accountType || 'user').toLowerCase();
  const alreadyReviewed = getRows_('Reviews').some(function (r) {
    const storedReviewerType = String(r.reviewerType || 'user').toLowerCase();
    return Number(r.userId) === auth.accountId && storedReviewerType === reviewerType &&
      Number(r.productId) === productId &&
      String(r.reviewType || 'product').toLowerCase() === 'product' &&
      String(r.status || 'active').toLowerCase() === 'active';
  });
  const eligibleOrder = alreadyReviewed ? null : getRows_('Orders').find(function (o) {
    return Number(o.buyerId) === auth.accountId &&
      String(o.buyerType || 'user').toLowerCase() === reviewerType &&
      Number(o.productId) === productId && orderReviewEligible_(o);
  });
  return {
    eligible: !!eligibleOrder,
    orderId: eligibleOrder ? Number(eligibleOrder.orderId) : null,
    reason: eligibleOrder ? '' : (alreadyReviewed ? 'You have already reviewed this product.' : 'A delivered and paid order is required before reviewing this product.')
  };
}

function sellerReviewEligibility_(token, sellerId) {
  const auth = requireUser_(token);
  const reviewedOrders = getRows_('Reviews').filter(function (r) {
    return Number(r.userId) === auth.accountId &&
      String(r.reviewType || (r.sellerId ? 'seller' : '')).toLowerCase() === 'seller' &&
      String(r.status || 'active').toLowerCase() === 'active';
  }).map(function (r) { return String(r.orderId || ''); });
  const eligibleOrder = getRows_('Orders').find(function (o) {
    return Number(o.buyerId) === auth.accountId &&
      String(o.buyerType || 'user').toLowerCase() === 'user' &&
      Number(o.sellerId) === sellerId &&
      String(o.sellerType || 'user').toLowerCase() === 'user' &&
      orderReviewEligible_(o) &&
      reviewedOrders.indexOf(String(o.orderId)) === -1;
  });
  return { eligible: !!eligibleOrder, orderId: eligibleOrder ? Number(eligibleOrder.orderId) : null, reason: eligibleOrder ? '' : 'A delivered purchase from this seller is required.' };
}

function reviewSeller_(token, b) {
  // Both user and artist accounts can review a seller after a qualifying purchase.
  const auth = requireAuth_(token);
  required_(b, ['sellerId', 'sellerType', 'orderId', 'rating', 'comment']);
  const sellerId = Number(b.sellerId);
  const orderId = Number(b.orderId);
  const sellerType = String(b.sellerType || 'user').toLowerCase();
  const reviewerType = String(auth.accountType || 'user').toLowerCase();
  const order = find_('Orders', 'orderId', orderId);
  if (!order || Number(order.buyerId) !== auth.accountId ||
      String(order.buyerType || 'user').toLowerCase() !== reviewerType ||
      Number(order.sellerId) !== sellerId ||
      String(order.sellerType || 'user').toLowerCase() !== sellerType) {
    throw apiError_(403, 'You can only review a seller you purchased from using this account.');
  }
  if (!orderReviewEligible_(order)) {
    throw apiError_(400, 'A confirmed or delivered order with paid payment is required to review this seller.');
  }
  const rating = Number(b.rating);
  const comment = clean_(b.comment);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw apiError_(400, 'Rating must be between 1 and 5.');
  if (comment.length < 5 || comment.length > 500) throw apiError_(400, 'Review must be between 5 and 500 characters.');
  // Enforce one review per seller for each reviewer account, not one per order.
  const existing = getRows_('Reviews').find(function (r) {
    return Number(r.userId) === Number(auth.accountId) &&
      String(r.reviewerType || 'user').toLowerCase() === reviewerType &&
      Number(r.sellerId || 0) === sellerId &&
      String(r.sellerType || 'user').toLowerCase() === sellerType &&
      String(r.reviewType || (r.sellerId ? 'seller' : '')).toLowerCase() === 'seller' &&
      String(r.status || 'active').toLowerCase() === 'active';
  });
  if (existing) throw apiError_(409, 'You have already reviewed this seller. You can review each seller only once.');
  const id = nextId_('Reviews', 'reviewId');
  append_('Reviews', {
    reviewId: id, userId: auth.accountId, reviewerType: reviewerType,
    productId: '', artistId: sellerType === 'artist' ? sellerId : '',
    sellerId: sellerId, sellerType: sellerType, orderId: orderId, reviewType: 'seller',
    rating: rating, comment: comment, status: 'active', createdAt: now_(), updatedAt: now_()
  });
  // Rewards are currently a user-account feature; artist reviews are still saved normally.
  if (reviewerType === 'user') addReward_(auth.accountId, 5, 'Seller review', 'review', id);
  addNotification_(
    sellerId, 'New seller review',
    'A buyer left a ' + rating + '-star review about your selling experience.',
    'review', id, sellerType
  );
  return reviewPublic_(find_('Reviews', 'reviewId', id));
}

// Public contact card for a user who is selling on EcoLoop. Contact details are
// read from the Users and Addresses sheets; this endpoint exposes only the fields
// needed by the seller-contact card.
function publicUserSellerContact_(sellerId) {
  const user = find_('Users', 'userId', Number(sellerId));
  if (!user || String(user.status || '').toLowerCase() !== 'active') {
    throw apiError_(404, 'Seller not found.');
  }
  const addresses = getRows_('Addresses')
    .filter(function (row) {
      return Number(row.ownerId) === Number(sellerId) &&
        String(row.ownerType || 'user').toLowerCase() === 'user';
    })
    .sort(function (a, b) {
      const aDefault = String(a.isDefault).toLowerCase() === 'true' || String(a.isDefault) === '1';
      const bDefault = String(b.isDefault).toLowerCase() === 'true' || String(b.isDefault) === '1';
      if (aDefault !== bDefault) return bDefault ? 1 : -1;
      return Number(b.addressId || 0) - Number(a.addressId || 0);
    });
  const address = addresses.length ? addresses[0] : {};
  return {
    userId: Number(user.userId),
    sellerType: 'user',
    name: [user.firstName, user.lastName].filter(function (value) { return clean_(value) !== ''; }).join(' '),
    phone: String(user.phone || address.phone || ''),
    email: String(user.email || ''),
    address: [address.addressLine, address.area].filter(function (value) { return clean_(value) !== ''; }).join(', '),
    city: String(address.city || user.city || ''),
    state: String(address.state || user.state || ''),
    pincode: String(address.pincode || '')
  };
}

// Public contact card for an artist/ReMaker selling on EcoLoop. Keep this
// response limited to the contact fields used by the order-detail contact card.
function publicArtistSellerContact_(artistId) {
  const artist = find_('Artists', 'artistId', Number(artistId));
  if (!artist || String(artist.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(404, 'Artist not found.');
  }

  return {
    artistId: Number(artist.artistId),
    sellerId: Number(artist.artistId),
    sellerType: 'artist',
    name: String(artist.userName || ''),
    phone: String(artist.phone || ''),
    email: String(artist.email || ''),
    city: String(artist.city || ''),
    state: String(artist.state || ''),
    profilePhotoUrl: String(artist.profilePhotoUrl || '')
  };
}

function sellerReviews_(sellerType, sellerId) {
  return getRows_('Reviews').filter(function (r) {
    return String(r.status || '').toLowerCase() === 'active' &&
      String(r.reviewType || (r.sellerId ? 'seller' : '')).toLowerCase() === 'seller' &&
      Number(r.sellerId) === sellerId &&
      String(r.sellerType || 'user').toLowerCase() === sellerType;
  }).map(reviewPublic_);
}

function reviewProduct_(token, b) {
  const auth = requireAuth_(token);
  required_(b, ['productId', 'orderId', 'rating', 'comment']);
  const reviewerType = String(auth.accountType || 'user').toLowerCase();
  const productId = Number(b.productId);
  const orderId = Number(b.orderId);
  const product = find_('Products', 'productId', productId);
  if (!product) throw apiError_(404, 'Product not found.');

  const order = find_('Orders', 'orderId', orderId);
  if (!order || Number(order.buyerId) !== auth.accountId ||
      String(order.buyerType || 'user').toLowerCase() !== reviewerType ||
      Number(order.productId) !== productId) {
    throw apiError_(403, 'You can only review a product from your own order.');
  }
  if (!orderReviewEligible_(order)) {
    throw apiError_(400, 'The order must be delivered and paid before you can review this product.');
  }

  const rating = Number(b.rating);
  const comment = clean_(b.comment);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw apiError_(400, 'Rating must be a whole number between 1 and 5.');
  }
  if (comment.length < 5 || comment.length > 500) {
    throw apiError_(400, 'Review must be between 5 and 500 characters.');
  }

  const existing = getRows_('Reviews').find(function (row) {
    return Number(row.userId) === auth.accountId &&
      String(row.reviewerType || 'user').toLowerCase() === reviewerType &&
      Number(row.productId) === productId &&
      String(row.reviewType || 'product').toLowerCase() === 'product' &&
      String(row.status || 'active').toLowerCase() === 'active';
  });
  if (existing) throw apiError_(409, 'You have already reviewed this product.');

  const id = nextId_('Reviews', 'reviewId');
  append_('Reviews', {
    reviewId: id,
    userId: auth.accountId,
    reviewerType: reviewerType,
    productId: productId,
    artistId: '', sellerId: '', sellerType: '', orderId: orderId,
    reviewType: 'product', rating: rating, comment: comment,
    status: 'active', createdAt: now_(), updatedAt: now_()
  });

  // Preserve the existing user-side reward behavior; the Rewards sheet is user-scoped.
  if (reviewerType === 'user') addReward_(auth.accountId, 5, 'Product review', 'review', id);

  // Product owner notification supports either User or Artist sellers.
  addNotification_(
    Number(product.sellerId), 'New product review',
    'A ' + (reviewerType === 'artist' ? 'ReMaker' : 'buyer') + ' left a ' + rating + '-star review on "' + String(product.title || 'your listing') + '".',
    'review', id, String(product.sellerType || 'user').toLowerCase()
  );
  return reviewPublic_(find_('Reviews', 'reviewId', id));
}

function productReviews_(productId) {
  return getRows_('Reviews')
    .filter(function (row) {
      return Number(row.productId) === productId && String(row.status) === 'active';
    })
    .map(reviewPublic_);
}


function artistProductReviews_(token) {
  const auth = requireArtist_(token);
  const ownedProducts = getRows_('Products').filter(function (product) {
    return Number(product.sellerId) === Number(auth.accountId) &&
      String(product.sellerType || '').toLowerCase() === 'artist';
  });
  const byId = {};
  ownedProducts.forEach(function (product) { byId[Number(product.productId)] = product; });
  const ids = Object.keys(byId);
  if (!ids.length) return [];
  return getRows_('Reviews')
    .filter(function (review) {
      return ids.indexOf(String(Number(review.productId))) !== -1 &&
        String(review.reviewType || 'product').toLowerCase() === 'product' &&
        String(review.status || '').toLowerCase() === 'active';
    })
    .map(function (review) {
      const item = reviewPublic_(review);
      const product = byId[Number(review.productId)];
      item.productTitle = String(product.title || 'Product');
      const images = jsonArray_(product.imageUrls);
      item.productImage = images.length ? publicDriveImageUrl_(images[0]) : '';
      return item;
    })
    .sort(function (a, b) {
      return (new Date(b.createdAt || 0).getTime() || 0) - (new Date(a.createdAt || 0).getTime() || 0);
    });
}

function reviewArtist_(token, b) {
  // User and artist accounts may review an artist they purchased from.
  const auth = requireAuth_(token);
  required_(b, ['artistId', 'orderId', 'rating', 'comment']);

  const artistId = Number(b.artistId);
  const orderId = Number(b.orderId);
  const reviewerType = String(auth.accountType || 'user').toLowerCase();
  const artist = find_('Artists', 'artistId', artistId);
  if (!artist) throw apiError_(404, 'Artist not found.');

  const order = find_('Orders', 'orderId', orderId);
  if (!order || Number(order.buyerId) !== auth.accountId ||
      String(order.buyerType || 'user').toLowerCase() !== reviewerType ||
      Number(order.sellerId) !== artistId ||
      String(order.sellerType || '').toLowerCase() !== 'artist') {
    throw apiError_(403, 'You can only review an artist you purchased from using this account.');
  }
  if (!orderReviewEligible_(order)) {
    throw apiError_(400, 'A delivered order with confirmed payment is required to review this artist.');
  }

  const rating = Number(b.rating);
  const comment = clean_(b.comment);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw apiError_(400, 'Rating must be between 1 and 5.');
  }
  if (comment.length < 5 || comment.length > 500) {
    throw apiError_(400, 'Review must be between 5 and 500 characters.');
  }

  const existing = getRows_('Reviews').find(function (row) {
    const rowType = String(row.reviewType || '').toLowerCase();
    const rowIsArtistReview = Number(row.artistId || 0) === artistId ||
      (Number(row.sellerId || 0) === artistId && String(row.sellerType || '').toLowerCase() === 'artist' && rowType !== 'product');
    return Number(row.userId) === Number(auth.accountId) &&
      String(row.reviewerType || 'user').toLowerCase() === reviewerType &&
      rowIsArtistReview &&
      String(row.productId || '') === '' &&
      String(row.status || 'active').toLowerCase() === 'active';
  });
  if (existing) throw apiError_(409, 'You already reviewed this artist.');

  const id = nextId_('Reviews', 'reviewId');
  append_('Reviews', {
    reviewId: id,
    userId: auth.accountId,
    reviewerType: reviewerType,
    productId: '',
    artistId: artistId,
    sellerId: artistId,
    sellerType: 'artist',
    orderId: orderId,
    reviewType: 'artist',
    rating: rating,
    comment: comment,
    status: 'active',
    createdAt: now_(),
    updatedAt: now_()
  });

  if (reviewerType === 'user') addReward_(auth.accountId, 5, 'Artist review', 'review', id);
  addNotification_(
    artistId, 'New artist review',
    'A buyer left a ' + rating + '-star review on your artist profile.',
    'review', id, 'artist'
  );

  return reviewPublic_(find_('Reviews', 'reviewId', id));
}

function artistReviews_(artistId) {
  return getRows_('Reviews')
    .filter(function (row) {
      const status = String(row.status || 'active').trim().toLowerCase();
      const type = String(row.reviewType || '').trim().toLowerCase();
      // This endpoint is specifically for feedback about the ReMaker, not
      // product reviews that happen to reference the same artistId.
      const isArtistReview = type === 'artist' || type === 'seller' ||
        (!type && !Number(row.productId || 0));
      return Number(row.artistId) === Number(artistId) &&
        status === 'active' && isArtistReview;
    })
    .map(reviewPublic_);
}

function reviewPublic_(row) {
  const reviewerType = String(row.reviewerType || 'user').toLowerCase();
  let reviewerName = '';
  if (reviewerType === 'artist') {
    const artist = find_('Artists', 'artistId', Number(row.userId));
    reviewerName = artist ? String(artist.userName || '') : '';
  } else {
    const reviewer = find_('Users', 'userId', Number(row.userId));
    reviewerName = reviewer ? [reviewer.firstName, reviewer.lastName].filter(function (part) { return String(part || '').trim(); }).join(' ') : '';
  }
  return {
    reviewId: Number(row.reviewId),
    userId: Number(row.userId),
    reviewerType: reviewerType,
    reviewerName: reviewerName || (reviewerType === 'artist' ? 'EcoLoop ReMaker' : 'EcoLoop buyer'),
    productId: row.productId === '' ? '' : Number(row.productId),
    artistId: row.artistId === '' ? '' : Number(row.artistId),
    sellerId: row.sellerId === '' || row.sellerId == null ? '' : Number(row.sellerId),
    sellerType: row.sellerType || '',
    orderId: row.orderId === '' || row.orderId == null ? '' : Number(row.orderId),
    reviewType: row.reviewType || (row.sellerId ? 'seller' : 'product'),
    rating: Number(row.rating), comment: row.comment,
    status: row.status, createdAt: row.createdAt, updatedAt: row.updatedAt
  };
}

function myReviews_(token) {
  const auth = requireAuth_(token);
  const reviewerType = String(auth.accountType || 'user').toLowerCase();
  return getRows_('Reviews')
    .filter(function (row) {
      return Number(row.userId) === Number(auth.accountId) &&
        String(row.reviewerType || 'user').toLowerCase() === reviewerType &&
        String(row.status || 'active').toLowerCase() === 'active';
    })
    .map(function (row) {
      const review = reviewPublic_(row);
      const productId = Number(row.productId || 0);
      const storedSellerId = Number(row.sellerId || 0);
      const storedArtistId = Number(row.artistId || 0);
      const rawType = String(row.reviewType || '').trim().toLowerCase();
      const isProductReview = productId > 0 && (rawType === 'product' || (!rawType && !storedArtistId && !storedSellerId));
      const isArtistReview = !isProductReview &&
        (storedArtistId > 0 || String(row.sellerType || '').toLowerCase() === 'artist');
      const sellerType = isArtistReview ? 'artist' : String(row.sellerType || 'user').toLowerCase();
      const targetSellerId = isArtistReview ? (storedArtistId || storedSellerId) : storedSellerId;
      const product = productId ? find_('Products', 'productId', productId) : null;
      let seller = null;
      let sellerName = '';
      let sellerImage = '';
      if (targetSellerId > 0 && sellerType === 'artist') {
        seller = find_('Artists', 'artistId', targetSellerId);
        sellerName = seller ? String(seller.userName || '') : '';
      } else if (targetSellerId > 0) {
        seller = find_('Users', 'userId', targetSellerId);
        sellerName = seller ? [seller.firstName, seller.lastName].filter(function (part) { return String(part || '').trim() !== ''; }).join(' ') : '';
      }
      if (seller) sellerImage = String(seller.profilePhotoUrl || '');
      review.reviewType = isProductReview ? 'product' : 'seller';
      review.productTitle = product ? String(product.title || 'Product') : '';
      review.productImage = product ? (jsonArray_(product.imageUrls).length ? publicDriveImageUrl_(jsonArray_(product.imageUrls)[0]) : '') : '';
      review.sellerId = targetSellerId > 0 ? targetSellerId : '';
      review.sellerType = sellerType;
      review.artistId = isArtistReview ? targetSellerId : (storedArtistId || '');
      review.sellerName = sellerName || (isArtistReview ? 'ReMaker / Artist' : 'Seller');
      review.sellerImage = sellerImage;
      review.targetName = isProductReview ? (review.productTitle || 'Product') : review.sellerName;
      review.targetType = isProductReview ? 'product' : sellerType;
      return review;
    })
    .sort(function (a, b) {
      const dateA = new Date(a.createdAt || 0).getTime() || 0;
      const dateB = new Date(b.createdAt || 0).getTime() || 0;
      return dateB - dateA;
    });
}

function deleteMyReview_(token, reviewId) {
  const auth = requireAuth_(token);
  if (!Number.isInteger(reviewId) || reviewId <= 0) throw apiError_(400, 'Invalid review ID.');
  const review = find_('Reviews', 'reviewId', reviewId);
  if (!review) throw apiError_(404, 'Review not found.');
  if (Number(review.userId) !== Number(auth.accountId) ||
      String(review.reviewerType || 'user').toLowerCase() !== String(auth.accountType || 'user').toLowerCase()) {
    throw apiError_(403, 'You can only delete your own reviews.');
  }
  if (String(review.status || 'active').toLowerCase() !== 'active') throw apiError_(404, 'This review is no longer active.');
  update_('Reviews', 'reviewId', reviewId, { status: 'deleted', updatedAt: now_() });
  return { deleted: true, reviewId: reviewId, message: 'Review deleted successfully.' };
}

function updateMyReview_(token, reviewId, b) {
  const auth = requireAuth_(token);
  const review = find_('Reviews', 'reviewId', reviewId);
  if (!review || String(review.status || 'active').toLowerCase() !== 'active') throw apiError_(404, 'Review not found.');
  if (Number(review.userId) !== Number(auth.accountId) ||
      String(review.reviewerType || 'user').toLowerCase() !== String(auth.accountType || 'user').toLowerCase()) {
    throw apiError_(403, 'You can only edit your own reviews.');
  }
  if (String(review.reviewType || 'product').toLowerCase() !== 'product' || !Number(review.productId)) {
    throw apiError_(400, 'Only product reviews can be edited here.');
  }
  const rating = Number(b.rating);
  const comment = clean_(b.comment);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw apiError_(400, 'Rating must be a whole number between 1 and 5.');
  if (comment.length < 5 || comment.length > 500) throw apiError_(400, 'Review must be between 5 and 500 characters.');
  update_('Reviews', 'reviewId', reviewId, { rating: rating, comment: comment, updatedAt: now_() });
  return reviewPublic_(find_('Reviews', 'reviewId', reviewId));
}

function followerIdentity_(row) {
  const type = String(row.followerType || '').trim().toLowerCase();
  const id = Number(row.followerId || 0);

  if ((type === 'user' || type === 'artist') && id > 0) {
    return { type: type, id: id };
  }

  // Backward compatibility for existing Followers rows created before
  // followerType/followerId were added. Historically all followers were users.
  const legacyUserId = Number(row.userId || 0);
  if (legacyUserId > 0) return { type: 'user', id: legacyUserId };

  return null;
}

function followerKey_(identity) {
  return identity ? identity.type + ':' + Number(identity.id) : '';
}

function uniqueFollowerRows_(rows) {
  const seen = {};
  const result = [];

  rows.forEach(function (row) {
    const identity = followerIdentity_(row);
    if (!identity) return;

    const key = followerKey_(identity) + ':' + Number(row.artistId || 0);
    if (seen[key]) return;

    seen[key] = true;
    result.push({ row: row, identity: identity });
  });

  return result;
}

function followArtist_(token, artistId) {
  const auth = requireAuth_(token);
  const targetId = Number(artistId);

  if (!Number.isInteger(targetId) || targetId <= 0) {
    throw apiError_(400, 'Invalid artist ID.');
  }

  if (!find_('Artists', 'artistId', targetId)) {
    throw apiError_(404, 'Artist not found.');
  }

  if (auth.accountType === 'artist' && auth.accountId === targetId) {
    throw apiError_(400, 'You cannot follow your own artist profile.');
  }

  const existing = getRows_('Followers').find(function (row) {
    const identity = followerIdentity_(row);
    return identity &&
      identity.type === auth.accountType &&
      Number(identity.id) === auth.accountId &&
      Number(row.artistId) === targetId;
  });

  if (existing) {
    return {
      following: true,
      followId: Number(existing.followId),
      artistId: targetId,
      followerCount: uniqueFollowerRows_(
        getRows_('Followers').filter(function (row) {
          return Number(row.artistId) === targetId;
        })
      ).length
    };
  }

  const id = nextId_('Followers', 'followId');
  append_('Followers', {
    followId: id,
    // Keep userId populated for legacy reporting/rewards compatibility.
    userId: auth.accountType === 'user' ? auth.accountId : '',
    artistId: targetId,
    createdAt: now_(),
    followerType: auth.accountType,
    followerId: auth.accountId
  });

  // Rewards are stored against user accounts; artist follows do not create
  // user reward records.
  if (auth.accountType === 'user') {
    addReward_(auth.accountId, 2, 'Followed an artist', 'artist', targetId);
  }

  const count = uniqueFollowerRows_(
    getRows_('Followers').filter(function (row) {
      return Number(row.artistId) === targetId;
    })
  ).length;

  const followerAccount = account_(auth.accountType, auth.accountId) || {};
  const followerName = auth.accountType === 'artist'
    ? String(followerAccount.userName || 'Another ReMaker')
    : [followerAccount.firstName, followerAccount.lastName].filter(function (part) { return String(part || '').trim(); }).join(' ') || 'An EcoLoop user';
  try {
    addNotification_(
      targetId,
      'You have a new follower',
      followerName + ' started following your ReMaker profile.',
      'follower', id, 'artist'
    );
  } catch (notificationError) {
    console.error('Follow was saved, but follower notification failed: ' + notificationError);
  }

  return {
    following: true,
    followId: id,
    artistId: targetId,
    followerCount: count
  };
}

function unfollowArtist_(token, artistId) {
  const auth = requireAuth_(token);
  const targetId = Number(artistId);

  if (!Number.isInteger(targetId) || targetId <= 0) {
    throw apiError_(400, 'Invalid artist ID.');
  }

  const rows = getRows_('Followers');
  rows.forEach(function (row) {
    const identity = followerIdentity_(row);
    if (
      identity &&
      identity.type === auth.accountType &&
      Number(identity.id) === auth.accountId &&
      Number(row.artistId) === targetId
    ) {
      delete_('Followers', 'followId', Number(row.followId));
    }
  });

  const count = uniqueFollowerRows_(
    getRows_('Followers').filter(function (row) {
      return Number(row.artistId) === targetId;
    })
  ).length;

  return {
    following: false,
    artistId: targetId,
    followerCount: count
  };
}

function followers_(artistId, token) {
  const targetId = Number(artistId);
  const artistRow = find_('Artists', 'artistId', targetId);

  if (!artistRow) throw apiError_(404, 'Artist not found.');

  let viewer = null;
  if (token) viewer = requireAuth_(token);

  const rawRows = getRows_('Followers').filter(function (row) {
    return Number(row.artistId) === targetId;
  });
  const uniqueRows = uniqueFollowerRows_(rawRows);
  const allFollowRows = getRows_('Followers');

  const followers = uniqueRows.map(function (entry) {
    const row = entry.row;
    const identity = entry.identity;
    const account = account_(identity.type, identity.id);
    if (!account) return null;

    const isArtist = identity.type === 'artist';
    const name = isArtist
      ? String(account.userName || 'Artist')
      : [account.firstName, account.lastName].filter(function (part) {
          return String(part || '').trim();
        }).join(' ') || 'EcoLoop User';

    const followingCount = uniqueFollowerRows_(allFollowRows.filter(function (followRow) {
      const followIdentity = followerIdentity_(followRow);
      return followIdentity &&
        followIdentity.type === identity.type &&
        Number(followIdentity.id) === identity.id;
    })).length;

    const artistFollowers = isArtist
      ? uniqueFollowerRows_(allFollowRows.filter(function (followRow) {
          return Number(followRow.artistId) === identity.id;
        })).length
      : 0;

    const isFollowing = isArtist && viewer
      ? allFollowRows.some(function (followRow) {
          const followIdentity = followerIdentity_(followRow);
          return followIdentity &&
            followIdentity.type === viewer.accountType &&
            Number(followIdentity.id) === viewer.accountId &&
            Number(followRow.artistId) === identity.id;
        })
      : false;

    const publicAccount = {
      role: identity.type,
      userId: identity.type === 'user' ? identity.id : '',
      artistId: identity.type === 'artist' ? identity.id : '',
      id: identity.id,
      name: name,
      userName: isArtist ? String(account.userName || '') : '',
      username: isArtist
        ? String(account.userName || '')
        : String(account.email || '').split('@')[0],
      email: account.email || '',
      city: account.city || '',
      state: account.state || '',
      location: [account.city, account.state].filter(function (part) {
        return String(part || '').trim();
      }).join(', '),
      image: account.profilePhotoUrl || '',
      profileImage: account.profilePhotoUrl || '',
      profilePhotoUrl: account.profilePhotoUrl || '',
      bio: isArtist ? String(account.bio || '') : '',
      specialty: isArtist ? String(account.skills || '') : 'EcoLoop Member',
      skills: isArtist ? String(account.skills || '') : '',
      followers: isArtist ? artistFollowers + ' followers' : 'EcoLoop user',
      followerCount: isArtist ? artistFollowers : 0,
      followingCount: followingCount,
      following: isFollowing,
      canFollow: isArtist && !!viewer &&
        !(viewer.accountType === 'artist' && viewer.accountId === identity.id),
      verified: isArtist && !!String(account.certificationUrl || '').trim(),
      rating: 0,
      reviews: 0,
      sold: 0,
      createdAt: row.createdAt || ''
    };

    if (isArtist) {
      const reviews = getRows_('Reviews').filter(function (review) {
        return Number(review.artistId) === identity.id &&
          String(review.status || '').toLowerCase() === 'active';
      });
      publicAccount.reviews = reviews.length;
      publicAccount.rating = reviews.length
        ? Number((reviews.reduce(function (total, review) {
            return total + Number(review.rating || 0);
          }, 0) / reviews.length).toFixed(2))
        : 0;
      publicAccount.sold = getRows_('Orders').filter(function (order) {
        return Number(order.sellerId) === identity.id &&
          String(order.sellerType || '').toLowerCase() === 'artist' &&
          String(order.status || '').toLowerCase() === 'delivered';
      }).reduce(function (total, order) {
        return total + Number(order.quantity || 0);
      }, 0);
    }

    return publicAccount;
  }).filter(Boolean);

  return {
    artistId: targetId,
    count: followers.length,
    followers: followers
  };
}

function following_(token) {
  const auth = requireAuth_(token);

  return uniqueFollowerRows_(getRows_('Followers').filter(function (row) {
    const identity = followerIdentity_(row);
    return identity &&
      identity.type === auth.accountType &&
      Number(identity.id) === auth.accountId;
  })).map(function (entry) {
    const artist = account_('artist', Number(entry.row.artistId));
    if (!artist) return null;

    const followerCount = uniqueFollowerRows_(
      getRows_('Followers').filter(function (row) {
        return Number(row.artistId) === Number(artist.artistId);
      })
    ).length;

    return Object.assign({}, artist, {
      name: artist.userName || '',
      image: artist.profilePhotoUrl || '',
      username: artist.userName || '',
      followers: followerCount,
      followerCount: followerCount,
      following: true
    });
  }).filter(Boolean);
}

function rewards_(token) {
  const auth = requireAuth_(token);
  syncAcceptedDonationRewards_(auth.accountId);

  const donationsById = {};
  getRows_('Donations').forEach(function (donation) {
    donationsById[String(donation.donationId)] = donation;
  });
  const rows = getRows_('Rewards').filter(function (row) {
    if (Number(row.userId) !== auth.accountId) return false;
    if (String(row.referenceType || '').trim().toLowerCase() !== 'donation') return true;
    const donation = donationsById[String(row.referenceId)];
    return !!donation &&
      ['accepted', 'approved', 'completed'].indexOf(String(donation.status || '').trim().toLowerCase()) !== -1 &&
      String(row.reason || '').trim().toLowerCase().indexOf('accepted donation reward') === 0;
  });

  return {
    userId: auth.accountId,
    totalPoints: rows.reduce(function (total, row) {
      return total + Number(row.points || 0);
    }, 0),
    transactions: rows
      .sort(function (a, b) {
        return new Date(b.createdAt) - new Date(a.createdAt);
      })
      .map(rewardPublic_),
    vouchers: getRows_('RewardVouchers')
      .filter(function (row) { return String(row.status || 'active').toLowerCase() === 'active'; })
      .map(voucherPublic_),
    claims: getRows_('VoucherClaims')
      .filter(function (row) { return Number(row.userId) === auth.accountId; })
      .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); })
      .map(voucherClaimPublic_)
  };
}

function rewardHistory_(token) {
  return rewards_(token).transactions;
}

function addReward_(userId, points, reason, referenceType, referenceId) {
  append_('Rewards', {
    rewardId: nextId_('Rewards', 'rewardId'),
    userId: Number(userId),
    points: Number(points),
    reason: reason,
    referenceType: referenceType,
    referenceId: Number(referenceId || 0),
    createdAt: now_()
  });
}

function rewardPublic_(row) {
  return {
    rewardId: Number(row.rewardId),
    userId: Number(row.userId),
    points: Number(row.points),
    reason: row.reason,
    referenceType: row.referenceType,
    referenceId: Number(row.referenceId || 0),
    createdAt: row.createdAt
  };
}


function donationRewardStatus_(row) {
  var status = String(row.status || 'pending').trim().toLowerCase();
  if (status === 'rejected') return 'Not eligible — donation rejected';
  if (['accepted', 'approved', 'completed'].indexOf(status) !== -1) {
    var points = Number(row.rewardPoints || 0);
    if (String(row.rewardCredited || '').toLowerCase() === 'true') return points + ' Eco Points credited';
    return points > 0 ? 'Accepted — points will be credited on refresh' : 'Accepted — reward points pending in sheet';
  }
  return 'Pending acceptance';
}


function seedRewardVouchers_() {
  var rows = getRows_('RewardVouchers');
  if (rows.length) return;
  var stamp = now_();
  append_('RewardVouchers', {
    voucherId: 'FREE_PICKUP_500',
    title: 'Free Pickup Voucher',
    description: 'Redeem for one eligible free pickup.',
    pointsCost: 500,
    voucherType: 'free_pickup',
    value: '1 free pickup',
    status: 'active',
    createdAt: stamp,
    updatedAt: stamp
  });
}

function voucherPublic_(row) {
  return {
    voucherId: String(row.voucherId || ''),
    title: String(row.title || 'EcoLoop Voucher'),
    description: String(row.description || ''),
    pointsCost: Number(row.pointsCost || 0),
    voucherType: String(row.voucherType || 'voucher'),
    value: String(row.value || ''),
    status: String(row.status || 'active')
  };
}

function voucherClaimPublic_(row) {
  return {
    claimId: Number(row.claimId),
    userId: Number(row.userId),
    voucherId: String(row.voucherId || ''),
    voucherTitle: String(row.voucherTitle || ''),
    pointsCost: Number(row.pointsCost || 0),
    claimCode: String(row.claimCode || ''),
    status: String(row.status || 'claimed'),
    createdAt: row.createdAt
  };
}

function rewardClaims_(token) {
  var auth = requireAuth_(token);
  return getRows_('VoucherClaims')
    .filter(function (row) { return Number(row.userId) === auth.accountId; })
    .sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); })
    .map(voucherClaimPublic_);
}


function ecoImpact_(token) {
  const auth = requireAuth_(token);
  syncAcceptedDonationRewards_(auth.accountId);

  const orders = getRows_('Orders').filter(function (row) {
    return Number(row.buyerId) === auth.accountId && String(row.status) === 'delivered';
  });

  const donations = getRows_('Donations').filter(function (row) {
    return Number(row.userId) === auth.accountId && ['accepted', 'approved', 'completed'].indexOf(String(row.status || '').toLowerCase()) !== -1;
  });

  const donationById = {};
  donations.forEach(function (donation) { donationById[String(donation.donationId)] = donation; });
  const rewards = getRows_('Rewards').filter(function (row) {
    if (Number(row.userId) !== auth.accountId) return false;
    if (String(row.referenceType || '').trim().toLowerCase() !== 'donation') return true;
    const donation = donationById[String(row.referenceId)];
    return !!donation &&
      ['accepted', 'approved', 'completed'].indexOf(String(donation.status || '').trim().toLowerCase()) !== -1 &&
      String(row.reason || '').trim().toLowerCase().indexOf('accepted donation reward') === 0;
  });

  const reused = orders.reduce(function (total, row) {
    return total + Number(row.quantity || 0);
  }, 0);

  const donated = donations.length;
  const co2 = (reused * 2.5) + (donated * 3);
  const waste = (reused * 1.5) + (donated * 2);
  const points = rewards.reduce(function (total, row) {
    return total + Number(row.points || 0);
  }, 0);

  const impact = findEcoImpact_(auth.accountId);

  update_('EcoImpact', 'impactId', Number(impact.impactId), {
    itemsReused: reused,
    itemsDonated: donated,
    co2Saved: co2,
    wasteDiverted: waste,
    ecoPoints: points,
    updatedAt: now_()
  });

  return {
    userId: auth.accountId,
    itemsReused: reused,
    itemsDonated: donated,
    co2Saved: co2,
    wasteDiverted: waste,
    ecoPoints: points
  };
}



function artistPortfolioList_(token) {
  // Column setup is performed during setup/write operations, not on every read.
  // Avoiding schema checks here removes extra Spreadsheet service calls.
  const auth = requireArtist_(token);
  const rows = getRows_('Portfolio');
  return rows
    .filter(function (row) {
      return Number(row.artistId) === auth.accountId && String(row.status || 'active').toLowerCase() === 'active';
    })
    .sort(function (a, b) {
      const af = String(a.featured).toLowerCase() === 'true';
      const bf = String(b.featured).toLowerCase() === 'true';
      if (af !== bf) return bf ? 1 : -1;
      return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
    })
    .map(artistPortfolioPublic_);
}

function publicArtistPortfolioList_(artistId) {
  // Read each sheet only once for this request.
  const artist = find_('Artists', 'artistId', artistId);
  if (!artist || String(artist.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(404, 'Artist not found.');
  }
  return getRows_('Portfolio')
    .filter(function (row) {
      return Number(row.artistId) === artistId && String(row.status || 'active').toLowerCase() === 'active';
    })
    .sort(function (a, b) {
      const af = String(a.featured).toLowerCase() === 'true';
      const bf = String(b.featured).toLowerCase() === 'true';
      if (af !== bf) return bf ? 1 : -1;
      return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
    })
    .map(artistPortfolioPublic_);
}

function publicPortfolioDetails_(id) {
  // Read Portfolio once. The old flow read it, rewrote views, then read it again.
  const sheet = getSheet_('Portfolio');
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) throw apiError_(404, 'Portfolio work not found.');
  const headers = values[0].map(function (h) { return String(h || '').trim(); });
  const idIndex = headers.indexOf('portfolioId');
  const statusIndex = headers.indexOf('status');
  const viewsIndex = headers.indexOf('views');
  let row = null;
  let rowNumber = -1;
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][idIndex]) === String(id)) {
      row = {};
      headers.forEach(function (header, index) { row[header] = values[i][index]; });
      rowNumber = i + 1;
      break;
    }
  }
  if (!row || String(row.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(404, 'Portfolio work not found.');
  }
  // Preserve view counting, but update a single cell and reuse the already-read row.
  if (viewsIndex >= 0 && rowNumber > 1) {
    row.views = Number(row.views || 0) + 1;
    sheet.getRange(rowNumber, viewsIndex + 1).setValue(row.views);
  }
  const result = artistPortfolioPublic_(row);
  const artist = find_('Artists', 'artistId', Number(row.artistId));
  result.artist = artist ? {
    artistId: Number(artist.artistId),
    userName: String(artist.userName || ''),
    profilePhotoUrl: String(artist.profilePhotoUrl || ''),
    bio: String(artist.bio || ''),
    skills: String(artist.skills || ''),
    city: String(artist.city || ''),
    state: String(artist.state || '')
  } : null;
  return result;
}

function publicProductPortfolio_(productId) {
  const product = find_('Products', 'productId', productId);
  if (!product || ['published', 'active', 'available'].indexOf(String(product.status || '').toLowerCase()) < 0) {
    throw apiError_(404, 'Product not found.');
  }
  return getRows_('Portfolio')
    .filter(function (row) {
      return String(row.status || 'active').toLowerCase() === 'active' && String(row.productId || '') === String(productId);
    })
    .sort(function (a, b) {
      return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
    })
    .map(artistPortfolioPublic_);
}

function artistPortfolioCreate_(token, body) {
  ensurePortfolioColumns_();
  const auth = requireArtist_(token);
  required_(body, ['title', 'description', 'category']);

  const title = clean_(body.title);
  const description = clean_(body.description);
  const category = clean_(body.category);
  const caption = clean_(body.caption || '');
  if (title.length > 150) throw apiError_(400, 'Project title must be 150 characters or fewer.');
  if (description.length > 5000) throw apiError_(400, 'Description must be 5000 characters or fewer.');
  if (category.length > 80) throw apiError_(400, 'Category must be 80 characters or fewer.');
  if (caption.length > 180) throw apiError_(400, 'Caption must be 180 characters or fewer.');

  const id = nextId_('Portfolio', 'portfolioId');
  const beforeImageUrl = savePortfolioImage_(body, 'Before', id, 'before');
  const afterImageUrl = savePortfolioImage_(body, 'After', id, 'after');
  if (!beforeImageUrl || !afterImageUrl) {
    throw apiError_(400, 'Both before and after images are required.');
  }

  const timestamp = now_();
  const record = {
    portfolioId: id,
    artistId: auth.accountId,
    title: title,
    caption: caption,
    description: description,
    category: category,
    beforeImageUrl: beforeImageUrl,
    afterImageUrl: afterImageUrl,
    imageUrl: afterImageUrl,
    materialsUsed: clean_(body.materialsUsed || ''),
    processDescription: clean_(body.processDescription || ''),
    environmentalImpact: clean_(body.environmentalImpact || ''),
    productId: clean_(body.productId || ''),
    featured: body.featured === true || String(body.featured).toLowerCase() === 'true',
    likes: 0,
    views: 0,
    status: 'active',
    createdAt: timestamp,
    updatedAt: timestamp
  };
  append_('Portfolio', record);
  return artistPortfolioPublic_(find_('Portfolio', 'portfolioId', id));
}

function savePortfolioImage_(body, suffix, id, label) {
  const base64 = body['imageBase64' + suffix];
  if (!base64) return '';
  const fileName = clean_(body['fileName' + suffix]) ||
    ('portfolio_' + id + '_' + label + '.' + portfolioExtension_(body['mimeType' + suffix]));
  const mimeType = portfolioMimeType_(body['mimeType' + suffix], fileName);
  return saveFile_(base64, fileName, mimeType, CONFIG.PORTFOLIO_FOLDER, CONFIG.MAX_IMAGE_MB);
}

function artistPortfolioUpdate_(token, id, body) {
  ensurePortfolioColumns_();
  const auth = requireArtist_(token);
  const existing = find_('Portfolio', 'portfolioId', id);
  if (!existing || Number(existing.artistId) !== auth.accountId ||
      String(existing.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(404, 'Portfolio item not found.');
  }

  const updates = {};
  ['title', 'caption', 'description', 'category', 'materialsUsed',
   'processDescription', 'environmentalImpact', 'productId'].forEach(function (field) {
    if (body[field] !== undefined) updates[field] = clean_(body[field]);
  });
  if (updates.title !== undefined && !updates.title) throw apiError_(400, 'Project title is required.');
  if (updates.description !== undefined && !updates.description) throw apiError_(400, 'Description is required.');
  if (updates.category !== undefined && !updates.category) throw apiError_(400, 'Category is required.');
  if (updates.title && updates.title.length > 150) throw apiError_(400, 'Project title must be 150 characters or fewer.');
  if (updates.description && updates.description.length > 5000) throw apiError_(400, 'Description must be 5000 characters or fewer.');
  if (updates.category && updates.category.length > 80) throw apiError_(400, 'Category must be 80 characters or fewer.');
  if (updates.caption && updates.caption.length > 180) throw apiError_(400, 'Caption must be 180 characters or fewer.');

  if (body.featured !== undefined) {
    updates.featured = body.featured === true || String(body.featured).toLowerCase() === 'true';
  }
  const beforeImageUrl = savePortfolioImage_(body, 'Before', id, 'before');
  const afterImageUrl = savePortfolioImage_(body, 'After', id, 'after');
  if (beforeImageUrl) updates.beforeImageUrl = beforeImageUrl;
  if (afterImageUrl) {
    updates.afterImageUrl = afterImageUrl;
    updates.imageUrl = afterImageUrl; // legacy clients still use imageUrl.
  }
  if (body.imageUrl !== undefined && !afterImageUrl) {
    updates.imageUrl = clean_(body.imageUrl);
    updates.afterImageUrl = clean_(body.imageUrl);
  }
  updates.updatedAt = now_();
  update_('Portfolio', 'portfolioId', id, updates);
  return artistPortfolioPublic_(find_('Portfolio', 'portfolioId', id));
}

function artistPortfolioDelete_(token, id) {
  ensurePortfolioColumns_();
  const auth = requireArtist_(token);
  const existing = find_('Portfolio', 'portfolioId', id);
  if (!existing || Number(existing.artistId) !== auth.accountId ||
      String(existing.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(404, 'Portfolio item not found.');
  }
  // Soft delete so historical links and any product references do not break silently.
  update_('Portfolio', 'portfolioId', id, { status: 'deleted', updatedAt: now_() });
  return { portfolioId: id, deleted: true };
}

function artistPortfolioPublic_(row) {
  return {
    portfolioId: Number(row.portfolioId),
    artistId: Number(row.artistId),
    title: String(row.title || ''),
    caption: String(row.caption || ''),
    description: String(row.description || ''),
    category: String(row.category || ''),
    beforeImageUrl: String(row.beforeImageUrl || ''),
    afterImageUrl: String(row.afterImageUrl || row.imageUrl || ''),
    imageUrl: String(row.afterImageUrl || row.imageUrl || ''),
    materialsUsed: String(row.materialsUsed || ''),
    processDescription: String(row.processDescription || ''),
    environmentalImpact: String(row.environmentalImpact || ''),
    productId: row.productId === '' || row.productId == null ? null : row.productId,
    featured: row.featured === true || String(row.featured).toLowerCase() === 'true',
    likes: Number(row.likes || 0),
    views: Number(row.views || 0),
    status: String(row.status || 'active'),
    createdAt: row.createdAt || '',
    updatedAt: row.updatedAt || ''
  };
}

function portfolioExtension_(mimeType) {
  const mime = String(mimeType || '').toLowerCase();
  if (mime === 'image/png') return 'png';
  if (mime === 'image/webp') return 'webp';
  if (mime === 'image/gif') return 'gif';
  return 'jpg';
}

function portfolioMimeType_(mimeType, fileName) {
  const supplied = String(mimeType || '').toLowerCase().trim();
  const match = String(fileName || '').toLowerCase().match(/\.([a-z0-9]+)$/);
  const extension = match ? match[1] : '';
  const allowed = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif'
  };
  if (!allowed[extension]) throw apiError_(400, 'Portfolio images must be JPG, PNG, WEBP, or GIF.');
  if (supplied && supplied !== allowed[extension]) {
    throw apiError_(400, 'The image MIME type does not match the file extension.');
  }
  return allowed[extension];
}

function artistAnalytics_(token) {
  const auth = requireArtist_(token);

  const products = getRows_('Products').filter(function (row) {
    return Number(row.sellerId) === auth.accountId && String(row.sellerType || '').toLowerCase() === 'artist';
  });

  const orders = getRows_('Orders').filter(function (row) {
    return Number(row.sellerId) === auth.accountId && String(row.sellerType || '').toLowerCase() === 'artist';
  });

  const payments = getRows_('Payments').filter(function (row) {
    return Number(row.sellerId) === auth.accountId &&
      String(row.sellerType || '').toLowerCase() === 'artist' &&
      String(row.status).toLowerCase() === 'paid';
  });

  const followers = uniqueFollowerRows_(getRows_('Followers').filter(function (row) {
    return Number(row.artistId) === auth.accountId;
  }));

  const reviews = getRows_('Reviews').filter(function (row) {
    return Number(row.artistId) === auth.accountId && String(row.status) === 'active';
  });

  const revenue = payments.reduce(function (total, row) {
    return total + Number(row.amount || 0);
  }, 0);

  const averageRating = reviews.length
    ? reviews.reduce(function (total, row) {
      return total + Number(row.rating || 0);
    }, 0) / reviews.length
    : 0;

  return {
    artistId: auth.accountId,
    totalProducts: products.length,
    totalOrders: orders.length,
    pendingOrders: orders.filter(function (row) {
      return ['pending', 'confirmed', 'packed'].indexOf(String(row.status)) !== -1;
    }).length,
    completedOrders: orders.filter(function (row) {
      return String(row.status) === 'delivered';
    }).length,
    revenue: revenue,
    followers: followers.length,
    averageRating: Number(averageRating.toFixed(2)),
    reviews: reviews.length,
    productViews: products.reduce(function (total, row) {
      return total + Number(row.views || 0);
    }, 0),
    wishlistCount: products.reduce(function (total, row) {
      return total + Number(row.wishlistCount || 0);
    }, 0),
    sales: products.reduce(function (total, row) {
      return total + Number(row.salesCount || 0);
    }, 0)
  };
}

function artistProductAnalytics_(token) {
  const auth = requireArtist_(token);

  return getRows_('Products')
    .filter(function (row) {
      return Number(row.sellerId) === auth.accountId && String(row.sellerType || '').toLowerCase() === 'artist';
    })
    .map(function (row) {
      return {
        productId: Number(row.productId),
        title: row.title,
        views: Number(row.views || 0),
        wishlistCount: Number(row.wishlistCount || 0),
        salesCount: Number(row.salesCount || 0),
        revenue: Number(row.salesCount || 0) * Number(row.price || 0),
        status: row.status
      };
    });
}

function artistEarnings_(token) {
  const auth = requireArtist_(token);

  const rows = getRows_('Payments').filter(function (row) {
    return Number(row.sellerId) === auth.accountId &&
      String(row.sellerType || '').toLowerCase() === 'artist' &&
      String(row.status).toLowerCase() === 'paid';
  });

  const total = rows.reduce(function (sum, row) {
    return sum + Number(row.amount || 0);
  }, 0);

  return {
    artistId: auth.accountId,
    totalEarnings: total,
    transactions: rows.map(paymentPublic_)
  };
}

function publicArtists_(token) {
  // Public directory: only active artists are exposed. Authentication is optional;
  // when a valid session is supplied, each row includes the viewer's follow state.
  let viewer = null;
  if (token) {
    try { viewer = requireAuth_(token); } catch (ignored) { viewer = null; }
  }

  const artistRows = getRows_('Artists').filter(function (row) {
    return String(row.status || 'active').trim().toLowerCase() === 'active';
  });
  const followRows = getRows_('Followers');
  const viewerType = viewer ? String(viewer.accountType || viewer.type || '').toLowerCase() : '';
  const viewerId = viewer ? Number(viewer.accountId || (viewer.account && (viewer.account.userId || viewer.account.artistId)) || 0) : 0;

  const artists = artistRows.map(function (row) {
    const artistId = Number(row.artistId);
    const uniqueFollowers = uniqueFollowerRows_(followRows.filter(function (followRow) {
      return Number(followRow.artistId) === artistId;
    }));
    let isFollowing = false;
    if (viewer && viewerId > 0) {
      isFollowing = uniqueFollowers.some(function (entry) {
        const identity = entry.identity || followerIdentity_(entry.row);
        return identity && String(identity.type).toLowerCase() === viewerType && Number(identity.id) === viewerId;
      });
    }
    const result = artistPublic_(row);
    result.followerCount = uniqueFollowers.length;
    result.isFollowing = isFollowing;
    return result;
  });

  artists.sort(function (a, b) {
    return String(a.userName || '').localeCompare(String(b.userName || ''));
  });
  return { artists: artists, count: artists.length };
}


function createCustomService_(token, b) {
  const auth = requireUser_(token);
  required_(b, ['description', 'budget']);
  const description = clean_(b.description);
  const budget = Number(b.budget);
  if (description.length < 10) throw apiError_(400, 'Please describe your custom service in at least 10 characters.');
  if (!Number.isFinite(budget) || budget <= 0) throw apiError_(400, 'Enter a valid budget greater than zero.');
  const referenceId = b.referenceArtistId ? Number(b.referenceArtistId) : 0;
  let reference = null;
  if (referenceId) {
    reference = find_('Artists', 'artistId', referenceId);
    if (!reference || String(reference.status || 'active').toLowerCase() !== 'active') {
      throw apiError_(400, 'The selected artist is no longer available. Please choose another artist.');
    }
  }
  let photoUrls = [];
  if (Array.isArray(b.photoBase64) && b.photoBase64.length) {
    photoUrls = saveImages_(b.photoBase64, 'custom_service_' + auth.accountId + '_' + Date.now(), CONFIG.PRODUCT_FOLDER);
  }
  if (Array.isArray(b.photoUrls)) {
    photoUrls = photoUrls.concat(b.photoUrls.map(function (u) { return clean_(u); }).filter(Boolean)).slice(0, 5);
  }
  const id = nextId_('CustomServices', 'serviceId');
  const userName = [auth.account.firstName, auth.account.lastName].filter(Boolean).join(' ');
  const stamp = now_();
  const row = { serviceId: id, userId: auth.accountId, userName: userName, userCity: auth.account.city || '',
    userState: auth.account.state || '', description: description, budget: budget, photoUrls: JSON.stringify(photoUrls),
    referenceArtistId: referenceId || '', referenceArtistName: reference ? String(reference.userName || '') : '',
    status: reference ? 'Sent to artist' : 'Open', artistResponse: '', respondingArtistId: '', respondingArtistName: '',
    userMessage: '', declineAction: '', declinedArtistId: '', createdAt: stamp, updatedAt: stamp };
  append_('CustomServices', row);
  if (reference) {
    append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: referenceId,
      userType: 'artist', title: 'New custom service request',
      message: userName + ' from ' + [auth.account.city, auth.account.state].filter(Boolean).join(', ') + ' requested a custom service. Open the request to review the brief and budget.',
      type: 'custom_service_request', referenceId: String(id), isRead: 'false', createdAt: stamp });
  }
  return customServicePublic_(row, 'user');
}

function myCustomServices_(token) {
  const auth = requireUser_(token);
  return getRows_('CustomServices').filter(function (r) { return Number(r.userId) === auth.accountId; })
    .sort(function (a, b) { return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime(); })
    .map(function (r) { return customServicePublic_(r, 'user'); });
}

function artistCustomServices_(token) {
  const auth = requireArtist_(token);
  const rows = getRows_('CustomServices').filter(function (r) {
    const direct = Number(r.referenceArtistId || 0) === auth.accountId;
    const accepted = Number(r.acceptedArtistId || 0) === auth.accountId;
    const responses = parseCustomServiceResponses_(r);
    const hasOffer = responses.some(function (offer) { return Number(offer.artistId) === auth.accountId; });
    const activeOfferCount = responses.filter(function (offer) {
      return ['declined', 'rejected by user', 'not selected'].indexOf(String(offer.status || '').toLowerCase()) === -1;
    }).length;
    const availableOpen = !Number(r.referenceArtistId || 0) &&
      !Number(r.acceptedArtistId || 0) &&
      ['open', 'sent to artist', 'waiting for user to choose a remaker'].indexOf(String(r.status || '').toLowerCase()) >= 0 &&
      responses.length < 6 && !hasOffer;
    return direct || accepted || hasOffer || availableOpen;
  });
  rows.sort(function (a, b) {
    const ap = Number(a.referenceArtistId) === auth.accountId ? 0 : 1;
    const bp = Number(b.referenceArtistId) === auth.accountId ? 0 : 1;
    if (ap !== bp) return ap - bp;
    return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
  });
  return rows.map(function (r) { return customServicePublic_(r, 'artist', auth.accountId); });
}

function customServiceDetails_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  if (auth.accountType === 'user' && Number(row.userId) !== auth.accountId) throw apiError_(403, 'You cannot view this request.');
  if (auth.accountType === 'artist') {
    const isDirectArtist = Number(row.referenceArtistId || 0) === auth.accountId;
    const isRespondingArtist = Number(row.respondingArtistId || 0) === auth.accountId;
    const currentOffers = parseCustomServiceResponses_(row);
    const currentOfferCount = currentOffers.filter(function (offer) {
      return ['declined', 'rejected by user', 'not selected'].indexOf(String(offer.status || '').toLowerCase()) === -1;
    }).length;
    const alreadyOffered = currentOffers.some(function (offer) { return Number(offer.artistId) === auth.accountId; });
    const isOfferArtist = alreadyOffered;
    const isUnclaimedOpenPool = !Number(row.referenceArtistId || 0) &&
      !Number(row.acceptedArtistId || 0) &&
      ['open', 'sent to artist', 'waiting for user to choose a remaker'].indexOf(String(row.status || '').toLowerCase()) >= 0 &&
      currentOffers.length < 6 && !alreadyOffered;
    if (!isDirectArtist && !isRespondingArtist && !isOfferArtist && !isUnclaimedOpenPool) {
      throw apiError_(403, 'This request is assigned to another artist or is no longer available.');
    }
  }
  return customServicePublic_(row, auth.accountType, auth.accountId);
}

function parseCustomServiceResponses_(row) {
  try {
    const raw = row && row.artistResponses;
    const parsed = Array.isArray(raw) ? raw : JSON.parse(String(raw || '[]'));
    return Array.isArray(parsed) ? parsed.filter(function (x) { return x && Number(x.artistId) > 0; }) : [];
  } catch (ignored) { return []; }
}

function respondCustomService_(token, id, b) {
  const auth = requireArtist_(token);
  required_(b, ['response']);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  const currentStatus = String(row.status || '').toLowerCase();
  if (Number(row.acceptedArtistId || 0)) throw apiError_(409, 'The user has already accepted an artist for this request.');
  if (currentStatus === 'work done' || currentStatus === 'completed' || currentStatus === 'cancelled') {
    throw apiError_(409, 'This request is no longer accepting offers.');
  }
  if (Number(row.referenceArtistId || 0) && Number(row.referenceArtistId) !== auth.accountId) {
    throw apiError_(403, 'Only the artist selected by the user can respond to this direct request.');
  }
  const response = clean_(b.response);
  if (response.length < 5) throw apiError_(400, 'Please enter a response with at least 5 characters.');
  const status = String(b.status || 'Interested').trim();
  if (['Interested', 'Need more details', 'Declined'].indexOf(status) < 0) throw apiError_(400, 'Invalid response status.');

  let offers = parseCustomServiceResponses_(row);
  const existingIndex = offers.findIndex(function (offer) { return Number(offer.artistId) === auth.accountId; });
  if (status === 'Declined') {
    if (existingIndex >= 0) {
      offers[existingIndex].status = 'Declined';
      offers[existingIndex].response = response;
      offers[existingIndex].updatedAt = now_();
    } else {
      offers.push({ artistId: auth.accountId, artistName: String(auth.account.userName || 'ReMaker'),
        response: response, status: 'Declined', createdAt: now_(), updatedAt: now_() });
    }
  } else {
    if (existingIndex < 0 && offers.length >= 6) {
      throw apiError_(409, 'This request has reached its limit of 6 ReMaker responses.');
    }
    const offer = existingIndex >= 0 ? offers[existingIndex] : {
      artistId: auth.accountId, artistName: String(auth.account.userName || 'ReMaker'), createdAt: now_()
    };
    offer.response = response;
    offer.status = 'Waiting for user';
    offer.updatedAt = now_();
    offers = offers.filter(function (item) { return Number(item.artistId) !== auth.accountId; });
    offers.push(offer);
  }

  const activeOffers = offers.filter(function (offer) { return String(offer.status || '').toLowerCase() !== 'declined'; });
  const stamp = now_();
  const updates = {
    artistResponses: JSON.stringify(offers),
    status: status === 'Declined' && activeOffers.length === 0 ? 'Open' : (activeOffers.length ? 'Waiting for user to choose a ReMaker' : 'Open'),
    updatedAt: stamp
  };
  // Keep legacy fields populated for compatibility with existing screens/integrations.
  updates.respondingArtistId = auth.accountId;
  updates.respondingArtistName = String(auth.account.userName || 'ReMaker');
  updates.artistResponse = response;
  if (status === 'Declined' && activeOffers.length === 0) {
    updates.respondingArtistId = '';
    updates.respondingArtistName = '';
  }
  update_('CustomServices', 'serviceId', id, updates);
  append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: Number(row.userId), userType: 'user',
    title: status === 'Declined' ? 'ReMaker declined your request' : 'A ReMaker sent an offer',
    message: String(auth.account.userName || 'A ReMaker') + (status === 'Declined' ? ' is not available for your custom request.' : ' sent a response. Review the offer and accept or reject it.'),
    type: 'custom_service_response', referenceId: String(id), isRead: 'false', createdAt: stamp });
  return customServicePublic_(find_('CustomServices', 'serviceId', id), 'artist', auth.accountId);
}

function decideCustomServiceOffer_(token, id, b) {
  const auth = requireUser_(token);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  if (Number(row.userId) !== auth.accountId) throw apiError_(403, 'You cannot decide offers for this request.');
  if (Number(row.acceptedArtistId || 0)) throw apiError_(409, 'An artist has already been accepted for this request.');
  const artistId = Number(b.artistId || 0);
  const decision = String(b.decision || '').toLowerCase();
  if (!artistId || ['accept', 'reject'].indexOf(decision) < 0) throw apiError_(400, 'Choose an offer and select accept or reject.');
  const offers = parseCustomServiceResponses_(row);
  const offer = offers.find(function (item) { return Number(item.artistId) === artistId; });
  if (!offer || String(offer.status || '').toLowerCase() !== 'waiting for user') {
    throw apiError_(409, 'This offer is no longer available.');
  }
  const stamp = now_();
  if (decision === 'accept') {
    offers.forEach(function (item) {
      item.status = Number(item.artistId) === artistId ? 'Accepted' : 'Not selected';
      item.updatedAt = stamp;
    });
    const artist = find_('Artists', 'artistId', artistId);
    update_('CustomServices', 'serviceId', id, {
      artistResponses: JSON.stringify(offers),
      acceptedArtistId: artistId,
      acceptedArtistName: String(offer.artistName || (artist && artist.userName) || 'ReMaker'),
      referenceArtistId: artistId,
      referenceArtistName: String(offer.artistName || (artist && artist.userName) || 'ReMaker'),
      respondingArtistId: artistId,
      respondingArtistName: String(offer.artistName || (artist && artist.userName) || 'ReMaker'),
      artistResponse: String(offer.response || ''),
      status: 'In progress',
      updatedAt: stamp
    });
    append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: artistId, userType: 'artist',
      title: 'Your custom offer was accepted', message: 'The user accepted your offer for request #' + id + '. You can now coordinate the project.',
      type: 'custom_service_accepted', referenceId: String(id), isRead: 'false', createdAt: stamp });
    offers.forEach(function (item) {
      if (Number(item.artistId) !== artistId) {
        append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: Number(item.artistId), userType: 'artist',
          title: 'Custom request assigned to another ReMaker', message: 'The user selected another ReMaker for request #' + id + '.',
          type: 'custom_service_not_selected', referenceId: String(id), isRead: 'false', createdAt: stamp });
      }
    });
  } else {
    offer.status = 'Rejected by user';
    offer.updatedAt = stamp;
    update_('CustomServices', 'serviceId', id, { artistResponses: JSON.stringify(offers), updatedAt: stamp });
    append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: artistId, userType: 'artist',
      title: 'Custom offer not selected', message: 'The user did not select your offer for request #' + id + '.',
      type: 'custom_service_rejected', referenceId: String(id), isRead: 'false', createdAt: stamp });
  }
  return customServicePublic_(find_('CustomServices', 'serviceId', id), 'user');
}

function completeCustomService_(token, id) {
  const auth = requireUser_(token);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  if (Number(row.userId) !== auth.accountId) throw apiError_(403, 'You cannot complete this request.');
  if (!Number(row.acceptedArtistId || 0)) throw apiError_(409, 'Accept a ReMaker offer before marking the work done.');
  if (['completed', 'work done'].indexOf(String(row.status || '').toLowerCase()) >= 0) {
    return customServicePublic_(row, 'user');
  }
  const stamp = now_();
  update_('CustomServices', 'serviceId', id, { status: 'Work Done', workCompletedAt: stamp, updatedAt: stamp });
  append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: Number(row.acceptedArtistId), userType: 'artist',
    title: 'User marked the custom work done', message: 'The user marked request #' + id + ' as work done.',
    type: 'custom_service_completed', referenceId: String(id), isRead: 'false', createdAt: stamp });
  return customServicePublic_(find_('CustomServices', 'serviceId', id), 'user');
}

function addCustomServiceUserMessage_(token, id, b) {
  const auth = requireUser_(token);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  if (Number(row.userId) !== auth.accountId) throw apiError_(403, 'You cannot update this request.');
  const message = clean_(b.message);
  if (message.length < 5) throw apiError_(400, 'Please enter at least 5 characters of additional details.');
  const stamp = now_();
  update_('CustomServices', 'serviceId', id, { userMessage: message, updatedAt: stamp });
  const targetArtistId = Number(row.referenceArtistId || row.respondingArtistId || 0);
  if (targetArtistId) {
    append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: targetArtistId, userType: 'artist',
      title: 'Additional custom-service details', message: String(row.userName || 'A customer') + ' added details to request #' + id + '.',
      type: 'custom_service_request', referenceId: String(id), isRead: 'false', createdAt: stamp });
  }
  return customServicePublic_(find_('CustomServices', 'serviceId', id), 'user');
}

function reassignCustomService_(token, id, b) {
  const auth = requireUser_(token);
  const row = find_('CustomServices', 'serviceId', id);
  if (!row) throw apiError_(404, 'Custom service request not found.');
  if (Number(row.userId) !== auth.accountId) throw apiError_(403, 'You cannot update this request.');
  if (String(row.status || '').toLowerCase() !== 'waiting for user to choose another artist') {
    throw apiError_(409, 'This request is not waiting for a new artist selection.');
  }
  const artistId = Number(b.referenceArtistId || 0);
  if (!artistId) throw apiError_(400, 'Choose a ReMaker first.');
  const artist = find_('Artists', 'artistId', artistId);
  if (!artist || String(artist.status || 'active').toLowerCase() !== 'active') {
    throw apiError_(400, 'That ReMaker is no longer available. Please choose another.');
  }
  const stamp = now_();
  update_('CustomServices', 'serviceId', id, {
    referenceArtistId: artistId, referenceArtistName: String(artist.userName || ''),
    respondingArtistId: '', respondingArtistName: '', artistResponse: '',
    status: 'Sent to artist', declineAction: '', updatedAt: stamp
  });
  append_('Notifications', { notificationId: nextId_('Notifications', 'notificationId'), userId: artistId, userType: 'artist',
    title: 'New custom service request', message: String(row.userName || 'A customer') + ' selected you for custom service request #' + id + '.',
    type: 'custom_service_request', referenceId: String(id), isRead: 'false', createdAt: stamp });
  return customServicePublic_(find_('CustomServices', 'serviceId', id), 'user');
}

function customServicePublic_(r, viewerType, viewerId) {
  let photos = [];
  try {
    const parsed = JSON.parse(String(r.photoUrls || '[]'));
    photos = Array.isArray(parsed) ? parsed.filter(function (url) { return typeof url === 'string' && /^https?:\/\//i.test(url); }).slice(0, 5) : [];
  } catch (ignored) {}

  const respondingId = r.respondingArtistId ? Number(r.respondingArtistId) : 0;
  const respondingArtist = respondingId ? find_('Artists', 'artistId', respondingId) : null;
  const artistProfile = respondingArtist ? {
    artistId: Number(respondingArtist.artistId),
    name: String(respondingArtist.userName || r.respondingArtistName || ''),
    userName: String(respondingArtist.userName || r.respondingArtistName || ''),
    city: String(respondingArtist.city || ''),
    state: String(respondingArtist.state || ''),
    profilePhotoUrl: String(respondingArtist.profilePhotoUrl || '')
  } : null;

  // Contact details are returned only to an authorized artist viewing an eligible request.
  // User history/details never expose phone, email, or a saved street address to other users.
  let customerContact = null;
  if (String(viewerType || '').toLowerCase() === 'artist' &&
      Number(r.acceptedArtistId || 0) === Number(viewerId || 0)) {
    const user = find_('Users', 'userId', Number(r.userId));
    if (user) {
      const addresses = getRows_('Addresses').filter(function (addressRow) {
        return Number(addressRow.ownerId) === Number(r.userId) &&
          String(addressRow.ownerType || 'user').toLowerCase() === 'user';
      }).sort(function (a, b) {
        const aDefault = String(a.isDefault).toLowerCase() === 'true' || String(a.isDefault) === '1';
        const bDefault = String(b.isDefault).toLowerCase() === 'true' || String(b.isDefault) === '1';
        if (aDefault !== bDefault) return bDefault ? 1 : -1;
        return Number(b.addressId || 0) - Number(a.addressId || 0);
      });
      const address = addresses.length ? addresses[0] : null;
      customerContact = {
        userId: Number(user.userId),
        name: [user.firstName, user.lastName].filter(function (part) { return clean_(part) !== ''; }).join(' ') || String(r.userName || 'Customer'),
        email: String(user.email || ''),
        phone: String(user.phone || (address && address.phone) || ''),
        profilePhotoUrl: String(user.profilePhotoUrl || ''),
        address: address ? {
          label: String(address.label || 'Address'),
          name: String(address.name || ''),
          phone: String(address.phone || ''),
          addressLine: String(address.addressLine || ''),
          area: String(address.area || ''),
          city: String(address.city || user.city || r.userCity || ''),
          state: String(address.state || user.state || r.userState || ''),
          pincode: String(address.pincode || ''),
          isDefault: String(address.isDefault).toLowerCase() === 'true' || String(address.isDefault) === '1'
        } : {
          label: '', name: '', phone: '', addressLine: '', area: '',
          city: String(user.city || r.userCity || ''), state: String(user.state || r.userState || ''), pincode: '', isDefault: false
        }
      };
    }
  }

  const offers = parseCustomServiceResponses_(r);
  const viewerOffer = String(viewerType || '').toLowerCase() === 'artist'
    ? offers.find(function (offer) { return Number(offer.artistId) === Number(viewerId || 0); })
    : null;
  return {
    artistResponses: (String(viewerType || '').toLowerCase() === 'artist'
      ? offers.filter(function (offer) { return Number(offer.artistId) === Number(viewerId || 0); })
      : offers).map(function (offer) {
      return { artistId: Number(offer.artistId), artistName: String(offer.artistName || 'ReMaker'),
        response: String(offer.response || ''), status: String(offer.status || 'Waiting for user'),
        createdAt: String(offer.createdAt || ''), updatedAt: String(offer.updatedAt || '') };
    }),
    acceptedArtistId: r.acceptedArtistId ? Number(r.acceptedArtistId) : null,
    acceptedArtistName: String(r.acceptedArtistName || ''),
    workCompletedAt: String(r.workCompletedAt || ''),
    serviceId: Number(r.serviceId), userId: Number(r.userId), userName: String(r.userName || ''),
    userCity: String(r.userCity || ''), userState: String(r.userState || ''), description: String(r.description || ''),
    budget: Number(r.budget || 0), photoUrls: photos, referenceArtistId: r.referenceArtistId ? Number(r.referenceArtistId) : null,
    referenceArtistName: String(r.referenceArtistName || ''), status: String(r.status || 'Open'),
    artistResponse: String(viewerOffer ? viewerOffer.response : (r.artistResponse || '')),
    artistOfferStatus: String(viewerOffer ? viewerOffer.status : ''),
    userMessage: String(r.userMessage || ''),
    declineAction: String(r.declineAction || ''), declinedArtistId: r.declinedArtistId ? Number(r.declinedArtistId) : null, respondingArtistId: respondingId || null,
    respondingArtistName: String(r.respondingArtistName || ''), respondingArtist: artistProfile,
    customerContact: customerContact,
    createdAt: String(r.createdAt || ''), updatedAt: String(r.updatedAt || ''), viewerType: viewerType
  };
}

function notifications_(token) {
  const auth = requireAuth_(token);
  materializeAdminNotifications_(auth);
  maybeCreateAddressReminder_(auth);

  return getRows_('Notifications')
    .filter(function (row) {
      return Number(row.userId) === auth.accountId &&
        String(row.userType || 'user').toLowerCase() === auth.accountType;
    })
    .sort(function (a, b) {
      return parseIstDate_(b.createdAt).getTime() - parseIstDate_(a.createdAt).getTime();
    })
    .map(function (row) {
      var notification = notificationPublic_(row);
      var notificationType = String(notification.type || '').trim().toLowerCase();
      var notificationTitle = String(notification.title || '').trim().toLowerCase();

      // Include the actual claim code in voucher notifications, including older
      // notifications that were created before the code was added to the message.
      if (notificationType.indexOf('voucher') !== -1 ||
          notificationTitle.indexOf('voucher claimed') !== -1) {
        var claimId = Number(notification.referenceId || 0);
        if (claimId > 0) {
          var claim = find_('VoucherClaims', 'claimId', claimId);
          var claimCode = String(claim && claim.claimCode || '').trim();
          if (claimCode && String(notification.message || '').indexOf(claimCode) === -1) {
            notification.message = String(notification.message || '').trim() +
              '\n\nYour voucher claim code: ' + claimCode;
          }
          if (claim) {
            notification.claimCode = claimCode;
            notification.voucherTitle = String(claim.voucherTitle || 'EcoLoop Voucher');
          }
        }
      }
      return notification;
    });
}

function notificationRead_(token, id) {
  const auth = requireAuth_(token);
  const row = find_('Notifications', 'notificationId', id);

  if (!row || Number(row.userId) !== auth.accountId ||
      String(row.userType || 'user').toLowerCase() !== auth.accountType) {
    throw apiError_(404, 'Notification not found.');
  }

  update_('Notifications', 'notificationId', id, { isRead: 'true' });
  return notificationPublic_(find_('Notifications', 'notificationId', id));
}

function addNotification_(userId, title, message, type, referenceId, userType, lockAlreadyHeld) {
  const id = Number(userId);
  if (!id || !String(title || '').trim() || !String(message || '').trim()) return null;
  const normalizedType = String(userType || 'user').toLowerCase() === 'artist' ? 'artist' : 'user';

  const writeNotification = function () {
    append_('Notifications', {
      notificationId: nextIdUnlocked_('Notifications', 'notificationId'),
      userId: id,
      userType: normalizedType,
      title: clean_(title),
      message: clean_(message),
      type: clean_(type || 'general'),
      referenceId: Number(referenceId || 0),
      isRead: 'false',
      createdAt: now_()
    });
  };

  // Some transactions already hold the script lock. Avoid reacquiring it there.
  if (lockAlreadyHeld) {
    writeNotification();
    return true;
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    writeNotification();
  } finally {
    lock.releaseLock();
  }
  return true;
}

function notificationPublic_(row) {
  return {
    notificationId: Number(row.notificationId),
    userId: Number(row.userId),
    userType: String(row.userType || 'user').toLowerCase(),
    title: String(row.title || ''),
    message: String(row.message || ''),
    type: String(row.type || 'general'),
    referenceId: Number(row.referenceId || 0),
    isRead: String(row.isRead).toLowerCase() === 'true' || String(row.isRead) === '1',
    createdAt: row.createdAt
  };
}

/**
 * Creates a notification only once for the same account/type/reference pair.
 * Used for milestones and reminders so refreshes do not spam users.
 */

/**
 * If an account has no saved address, create one helpful in-app reminder.
 * It is intentionally one-time per account to avoid repeated reminders.
 */
function maybeCreateAddressReminder_(auth) {
  const addresses = getRows_('Addresses').filter(function (row) {
    return Number(row.ownerId) === auth.accountId &&
      String(row.ownerType || 'user').toLowerCase() === auth.accountType;
  });
  if (addresses.length) return;
  addNotificationOnce_(
    auth.accountId, auth.accountType,
    'Add your delivery address',
    'Save an address to make checkout and donation pickups faster.',
    'address_reminder', 0
  );
}

/**
 * Sheet-driven admin campaigns. Run setup() once after deploying this version
 * so the NotificationCampaigns tab and headers are created.
 *
 * Supported audience values: all, user, artist, specific.
 * Supported status values: active, paused, ended.
 * Optional startsAt/endsAt use yyyy-MM-dd HH:mm:ss (IST).
 */
function materializeAdminNotifications_(auth) {
  const sheet = getSheet_('NotificationCampaigns');
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return;
  const headers = values[0].map(function (v) { return String(v || '').trim(); });
  const idColumn = headers.indexOf('campaignId');
  if (idColumn < 0) return;

  // Assign IDs to campaigns created manually in the sheet with a blank campaignId.
  let maxId = 0;
  values.slice(1).forEach(function (row) {
    const value = Number(row[idColumn]);
    if (!isNaN(value) && value > maxId) maxId = value;
  });
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][idColumn] || '').trim() === '') {
      maxId++;
      sheet.getRange(i + 1, idColumn + 1).setValue(maxId);
      values[i][idColumn] = maxId;
    }
  }

  const now = Date.now();
  values.slice(1).forEach(function (raw) {
    const campaign = {};
    headers.forEach(function (header, index) { campaign[header] = raw[index]; });
    const status = String(campaign.status || '').trim().toLowerCase();
    if (status !== 'active') return;
    if (!String(campaign.title || '').trim() || !String(campaign.message || '').trim()) return;
    const startsAt = String(campaign.startsAt || '').trim();
    const endsAt = String(campaign.endsAt || '').trim();
    if (startsAt && parseIstDate_(startsAt).getTime() > now) return;
    if (endsAt && parseIstDate_(endsAt).getTime() < now) return;

    const audience = String(campaign.audience || 'all').trim().toLowerCase();
    const targetId = Number(campaign.targetUserId || 0);
    const targetType = String(campaign.targetUserType || '').trim().toLowerCase();
    if (audience === 'user' && auth.accountType !== 'user') return;
    if (audience === 'artist' && auth.accountType !== 'artist') return;
    if (audience === 'specific' &&
        (!targetId || targetId !== auth.accountId ||
         (targetType && targetType !== auth.accountType))) return;
    if (['all', 'user', 'artist', 'specific'].indexOf(audience) === -1) return;

    const campaignId = Number(campaign.campaignId);
    const campaignType = String(campaign.type || 'promo').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    addNotificationOnce_(
      auth.accountId, auth.accountType,
      String(campaign.title), String(campaign.message),
      'admin_' + campaignType, campaignId
    );
  });
}


function settingsGet_(token) {
  const auth = requireAuth_(token);
  return ensureSettings_(auth.accountId);
}

function settingsUpdate_(token, b) {
  const auth = requireAuth_(token);
  const settings = ensureSettings_(auth.accountId);
  const updates = {};

  ['notificationsEnabled', 'emailNotifications', 'language', 'theme'].forEach(function (field) {
    if (b[field] !== undefined) updates[field] = b[field];
  });

  updates.updatedAt = now_();
  update_('Settings', 'settingsId', Number(settings.settingsId), updates);

  return ensureSettings_(auth.accountId);
}

function ensureSettings_(userId) {
  const existing = getRows_('Settings').find(function (row) {
    return Number(row.userId) === Number(userId);
  });

  if (existing) return settingsPublic_(existing);
  return createSettings_(userId);
}

function createSettings_(userId) {
  const id = nextId_('Settings', 'settingsId');

  append_('Settings', {
    settingsId: id,
    userId: Number(userId),
    notificationsEnabled: 'true',
    emailNotifications: 'true',
    language: 'en',
    theme: 'system',
    createdAt: now_(),
    updatedAt: now_()
  });

  return settingsPublic_(find_('Settings', 'settingsId', id));
}

function settingsPublic_(row) {
  return {
    settingsId: Number(row.settingsId),
    userId: Number(row.userId),
    notificationsEnabled: String(row.notificationsEnabled) !== 'false',
    emailNotifications: String(row.emailNotifications) !== 'false',
    language: row.language || 'en',
    theme: row.theme || 'system',
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function deleteAccount_(token) {
  const auth = requireAuth_(token);
  const sheet = auth.accountType === 'user' ? 'Users' : 'Artists';
  const idField = auth.accountType === 'user' ? 'userId' : 'artistId';

  update_(sheet, idField, auth.accountId, {
    status: 'inactive',
    updatedAt: now_()
  });

  getRows_('Sessions')
    .filter(function (row) {
      return (
        String(row.accountType) === auth.accountType &&
        Number(row.accountId) === auth.accountId &&
        String(row.status) === 'active'
      );
    })
    .forEach(function (row) {
      update_('Sessions', 'sessionId', Number(row.sessionId), {
        status: 'revoked',
        lastUsedAt: now_()
      });
    });

  return { accountDeleted: true };
}


function requireUser_(token) {
  const auth = requireAuth_(token);
  if (auth.accountType !== 'user') throw apiError_(403, 'User account required.');
  return auth;
}

function requireArtist_(token) {
  const auth = requireAuth_(token);
  if (auth.accountType !== 'artist') throw apiError_(403, 'Artist account required.');
  return auth;
}

function account_(type, id) {
  if (type === 'user') {
    const row = find_('Users', 'userId', id);
    return row ? userPublic_(row) : null;
  }

  const row = find_('Artists', 'artistId', id);
  return row ? artistPublic_(row) : null;
}

function userPublic_(row) {
  return {
    userId: Number(row.userId),
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    phone: row.phone,
    gender: row.gender,
    city: row.city,
    state: row.state,
    stateCode: row.stateCode || '',
    profilePhotoUrl: row.profilePhotoUrl || '',
    role: 'user',
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function artistPublic_(row) {
  return {
    artistId: Number(row.artistId),
    userName: row.userName,
    email: row.email,
    phone: row.phone,
    city: row.city,
    state: row.state,
    stateCode: row.stateCode || '',
    profilePhotoUrl: row.profilePhotoUrl || '',
    bio: row.bio,
    skills: row.skills,
    experience: row.experience,
    certificationUrl: row.certificationUrl || '',
    role: 'artist',
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt
  };
}

function findEcoImpact_(userId) {
  let row = getRows_('EcoImpact').find(function (item) {
    return Number(item.userId) === Number(userId);
  });

  if (row) return row;

  createEcoImpact_(userId);
  return findEcoImpact_(userId);
}

function createEcoImpact_(userId) {
  if (getRows_('EcoImpact').some(function (row) { return Number(row.userId) === Number(userId); })) {
    return;
  }

  const id = nextId_('EcoImpact', 'impactId');
  append_('EcoImpact', {
    impactId: id,
    userId: Number(userId),
    itemsReused: 0,
    itemsDonated: 0,
    co2Saved: 0,
    wasteDiverted: 0,
    ecoPoints: 0,
    updatedAt: now_()
  });
}

function saveImages_(images, prefix, folderName) {
  if (!Array.isArray(images) || images.length === 0) return [];

  // Resolve the Drive folder once for the whole image batch. Previously this
  // searched the root and child folders again for every product photo.
  const folder = getFolder_(folderName);
  const maxBytes = CONFIG.MAX_IMAGE_MB * 1024 * 1024;
  const isPublicImageFolder =
    folderName === CONFIG.PROFILE_FOLDER ||
    folderName === CONFIG.PRODUCT_FOLDER ||
    folderName === CONFIG.DONATION_FOLDER ||
    folderName === CONFIG.PORTFOLIO_FOLDER;

  return images.map(function (item, index) {
    const isString = typeof item === 'string';
    let data = String(isString ? item : (item && item.base64) || '');
    if (!data) return '';

    const comma = data.indexOf(',');
    if (comma >= 0) data = data.substring(comma + 1);

    const bytes = Utilities.base64Decode(data);
    if (bytes.length > maxBytes) {
      throw apiError_(413, 'Each uploaded image must be 5 MB or smaller.');
    }

    const fileName = isString
      ? prefix + '_' + (index + 1) + '.jpg'
      : (item.fileName || (prefix + '_' + (index + 1) + '.jpg'));
    const mimeType = isString ? 'image/jpeg' : (item.mimeType || 'image/jpeg');
    const file = folder.createFile(Utilities.newBlob(bytes, mimeType, fileName));

    if (isPublicImageFolder) {
      try {
        file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      } catch (sharingError) {
        console.error('Could not enable link viewing for image ' + file.getId() + ': ' + sharingError);
        if (folderName === CONFIG.PROFILE_FOLDER) {
          throw apiError_(500, 'Could not make the profile photo viewable. Check Drive sharing permissions and deploy again.');
        }
      }
      return 'https://drive.google.com/uc?export=view&id=' + file.getId();
    }

    return file.getUrl();
  });
}

function saveFile_(base64, fileName, mimeType, folderName, maxMb) {
  if (!base64) return '';

  let data = String(base64);
  const comma = data.indexOf(',');
  if (comma >= 0) data = data.substring(comma + 1);

  const bytes = Utilities.base64Decode(data);
  const maxBytes = maxMb * 1024 * 1024;

  if (bytes.length > maxBytes) {
    throw apiError_(413, 'Uploaded file is too large.');
  }

  const blob = Utilities.newBlob(bytes, mimeType, fileName);
  const folder = getFolder_(folderName);
  const file = folder.createFile(blob);

  // Flutter Image.network needs an image URL that can be fetched without a
  // signed-in Google Drive session. Profile photos are intentionally included
  // alongside public listing/portfolio images; certificates remain private.
  if (folderName === CONFIG.PROFILE_FOLDER ||
      folderName === CONFIG.PRODUCT_FOLDER ||
      folderName === CONFIG.DONATION_FOLDER ||
      folderName === CONFIG.PORTFOLIO_FOLDER) {
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (sharingError) {
      console.error('Could not enable link viewing for image ' + file.getId() + ': ' + sharingError);
      if (folderName === CONFIG.PROFILE_FOLDER) {
        // Do not save a URL that the app cannot display.
        throw apiError_(500, 'Could not make the profile photo viewable. Check Drive sharing permissions and deploy again.');
      }
    }
    return 'https://drive.google.com/uc?export=view&id=' + file.getId();
  }

  // Keep certificates and other non-public files private.
  return file.getUrl();
}


function publicDriveImageUrl_(value) {
  const url = String(value || '').trim();
  if (!url) return '';
  const match = url.match(/(?:\/file\/d\/|[?&]id=)([A-Za-z0-9_-]+)/);
  if (match && /drive\.google\.com|docs\.google\.com/i.test(url)) {
    return 'https://drive.google.com/uc?export=view&id=' + match[1];
  }
  return url;
}

/**
 * Run ONCE from the Apps Script editor to repair existing image URLs across
 * Users, Artists, Products, Donations, and Portfolio.
 *
 * It converts Google Drive image links to the same direct-view format used by
 * profilePhotoUrl and enables Anyone-with-the-link viewing for those image
 * files. External image URLs are left unchanged. Certificates are untouched.
 *
 * Privacy note: anyone who obtains one of these image links can view the image.
 */
function repairAllImageSharing() {
  const summary = {
    processedRows: 0,
    processedImageUrls: 0,
    repairedImageUrls: 0,
    failedLinks: 0,
    unchangedExternalUrls: 0
  };

  function repairUrl_(rawValue, context) {
    const rawUrl = String(rawValue || '').trim();
    if (!rawUrl) return rawValue || '';

    const match = rawUrl.match(/(?:\/file\/d\/|[?&]id=)([A-Za-z0-9_-]+)/);
    if (!match || !/drive\.google\.com|docs\.google\.com/i.test(rawUrl)) {
      summary.unchangedExternalUrls++;
      return rawUrl;
    }

    summary.processedImageUrls++;
    const fileId = match[1];
    const directUrl = 'https://drive.google.com/uc?export=view&id=' + fileId;
    try {
      DriveApp.getFileById(fileId).setSharing(
        DriveApp.Access.ANYONE_WITH_LINK,
        DriveApp.Permission.VIEW
      );
      if (directUrl !== rawUrl) summary.repairedImageUrls++;
      return directUrl;
    } catch (error) {
      summary.failedLinks++;
      console.error('Image repair failed (' + context + ', file ' + fileId + '): ' + error);
      return rawUrl;
    }
  }

  function repairJsonImageArray_(rawValue, context) {
    const original = String(rawValue || '').trim();
    let images;
    try {
      images = Array.isArray(rawValue) ? rawValue : JSON.parse(original || '[]');
    } catch (error) {
      console.error('Invalid imageUrls JSON (' + context + '): ' + error);
      summary.failedLinks++;
      return rawValue;
    }
    if (!Array.isArray(images)) return rawValue;
    const repaired = images.map(function (url, index) {
      return repairUrl_(url, context + ' image ' + (index + 1));
    });
    return JSON.stringify(repaired);
  }

  // User and artist profile photos: one URL per row.
  [
    { name: 'Users', idField: 'userId', fields: ['profilePhotoUrl'] },
    { name: 'Artists', idField: 'artistId', fields: ['profilePhotoUrl'] }
  ].forEach(function (config) {
    getRows_(config.name).forEach(function (row) {
      summary.processedRows++;
      const updates = {};
      config.fields.forEach(function (field) {
        const oldValue = String(row[field] || '').trim();
        if (!oldValue) return;
        const newValue = repairUrl_(oldValue, config.name + ' ' + row[config.idField] + ' ' + field);
        if (newValue !== oldValue) updates[field] = newValue;
      });
      if (Object.keys(updates).length) {
        updates.updatedAt = now_();
        update_(config.name, config.idField, row[config.idField], updates);
      }
    });
  });

  // Product and donation imageUrls are JSON arrays; keep that sheet format.
  [
    { name: 'Products', idField: 'productId' },
    { name: 'Donations', idField: 'donationId' }
  ].forEach(function (config) {
    getRows_(config.name).forEach(function (row) {
      summary.processedRows++;
      const oldValue = String(row.imageUrls || '').trim();
      if (!oldValue) return;
      const newValue = repairJsonImageArray_(oldValue, config.name + ' ' + row[config.idField]);
      if (newValue !== oldValue) {
        update_(config.name, config.idField, row[config.idField], {
          imageUrls: newValue,
          updatedAt: now_()
        });
      }
    });
  });

  // Portfolio supports current and legacy image fields. Do not touch certificates.
  getRows_('Portfolio').forEach(function (row) {
    summary.processedRows++;
    const updates = {};
    ['beforeImageUrl', 'afterImageUrl', 'imageUrl'].forEach(function (field) {
      const oldValue = String(row[field] || '').trim();
      if (!oldValue) return;
      const newValue = repairUrl_(oldValue, 'Portfolio ' + row.portfolioId + ' ' + field);
      if (newValue !== oldValue) updates[field] = newValue;
    });
    if (Object.keys(updates).length) {
      updates.updatedAt = now_();
      update_('Portfolio', 'portfolioId', row.portfolioId, updates);
    }
  });

  console.log(JSON.stringify(summary));
  return summary;
}

function setup() {
  const spreadsheet = spreadsheet_();

  Object.keys(DB).forEach(function (sheetName) {
    ensureSheet_(spreadsheet, sheetName, DB[sheetName]);
  });

  seedCategories_();
  seedStates_();
  seedCities_();
  seedRewardVouchers_();

  return {
    success: true,
    sheets: Object.keys(DB)
  };
}

function seedStates_() {
  const sheet = getSheet_('States');
  if (sheet.getLastRow() > 1) return;
  const states = [
    [1, 'AP', 'Andhra Pradesh', 'active'], [2, 'AR', 'Arunachal Pradesh', 'active'], [3, 'AS', 'Assam', 'active'], [4, 'BR', 'Bihar', 'active'],
    [5, 'CG', 'Chhattisgarh', 'active'], [6, 'GA', 'Goa', 'active'], [7, 'GJ', 'Gujarat', 'active'], [8, 'HR', 'Haryana', 'active'],
    [9, 'HP', 'Himachal Pradesh', 'active'], [10, 'JH', 'Jharkhand', 'active'], [11, 'KA', 'Karnataka', 'active'], [12, 'KL', 'Kerala', 'active'],
    [13, 'MP', 'Madhya Pradesh', 'active'], [14, 'MH', 'Maharashtra', 'active'], [15, 'MN', 'Manipur', 'active'], [16, 'ML', 'Meghalaya', 'active'],
    [17, 'MZ', 'Mizoram', 'active'], [18, 'NL', 'Nagaland', 'active'], [19, 'OD', 'Odisha', 'active'], [20, 'PB', 'Punjab', 'active'],
    [21, 'RJ', 'Rajasthan', 'active'], [22, 'SK', 'Sikkim', 'active'], [23, 'TN', 'Tamil Nadu', 'active'], [24, 'TS', 'Telangana', 'active'],
    [25, 'TR', 'Tripura', 'active'], [26, 'UP', 'Uttar Pradesh', 'active'], [27, 'UK', 'Uttarakhand', 'active'], [28, 'WB', 'West Bengal', 'active'],
    [29, 'AN', 'Andaman and Nicobar Islands', 'active'], [30, 'CH', 'Chandigarh', 'active'],
    [31, 'DN', 'Dadra and Nagar Haveli and Daman and Diu', 'active'], [32, 'DL', 'Delhi', 'active'], [33, 'JK', 'Jammu and Kashmir', 'active'],
    [34, 'LA', 'Ladakh', 'active'], [35, 'LD', 'Lakshadweep', 'active'], [36, 'PY', 'Puducherry', 'active']
  ];
  sheet.getRange(2, 1, states.length, states[0].length).setValues(states);
}

function seedCities_() {
  const sheet = getSheet_('Cities');
  if (sheet.getLastRow() > 1) return;
  const cities = [
    [1, 'GJ', 'Ahmedabad', 'active'], [2, 'GJ', 'Anand', 'active'], [3, 'GJ', 'Bharuch', 'active'], [4, 'GJ', 'Bhavnagar', 'active'],
    [5, 'GJ', 'Gandhinagar', 'active'], [6, 'GJ', 'Jamnagar', 'active'], [7, 'GJ', 'Junagadh', 'active'], [8, 'GJ', 'Rajkot', 'active'],
    [9, 'GJ', 'Surat', 'active'], [10, 'GJ', 'Vadodara', 'active'], [11, 'MH', 'Mumbai', 'active'], [12, 'MH', 'Pune', 'active'],
    [13, 'MH', 'Nagpur', 'active'], [14, 'MH', 'Nashik', 'active'], [15, 'DL', 'Delhi', 'active'], [16, 'KA', 'Bengaluru', 'active'],
    [17, 'TN', 'Chennai', 'active'], [18, 'TS', 'Hyderabad', 'active'], [19, 'RJ', 'Jaipur', 'active'], [20, 'UP', 'Lucknow', 'active']
  ];
  sheet.getRange(2, 1, cities.length, cities[0].length).setValues(cities);
}

function seedCategories_() {
  const sheet = getSheet_('Categories');
  if (sheet.getLastRow() > 1) return;

  const timestamp = now_();
  const categories = [
    [1, 'Furniture', 'Upcycled and reclaimed furniture', '', 'active', 1, timestamp, timestamp],
    [2, 'Home Decor', 'Decorative eco-friendly products', '', 'active', 2, timestamp, timestamp],
    [3, 'Woodwork', 'Wooden and reclaimed wood products', '', 'active', 3, timestamp, timestamp],
    [4, 'Glass & Bottles', 'Products made from reused glass and bottles', '', 'active', 4, timestamp, timestamp],
    [5, 'Paper & Crafts', 'Paper crafts and handmade recycled products', '', 'active', 5, timestamp, timestamp],
    [6, 'Fashion', 'Upcycled clothing and accessories', '', 'active', 6, timestamp, timestamp],
    [7, 'Plants & Garden', 'Eco-friendly garden products', '', 'active', 7, timestamp, timestamp],
    [8, 'Other', 'Other sustainable products', '', 'active', 8, timestamp, timestamp]
  ];

  sheet.getRange(2, 1, categories.length, categories[0].length).setValues(categories);
}


function required_(object, fields) {
  fields.forEach(function (field) {
    if (object[field] === undefined || object[field] === null || String(object[field]).trim() === '') {
      throw apiError_(400, 'Missing required field: ' + field);
    }
  });
}

function emailAvailable_(email) {
  if (find_('Users', 'email', email) || find_('Artists', 'email', email)) {
    throw apiError_(409, 'Email is already registered.');
  }
}

function userPhoneAvailable_(phone) {
  const value = clean_(phone);

  if (!value) return;

  const existingUser = getRows_('Users').find(function (row) {
    return clean_(row.phone) === value;
  });

  const existingArtist = getRows_('Artists').find(function (row) {
    return clean_(row.phone) === value;
  });

  if (existingUser || existingArtist) {
    throw apiError_(409, 'Phone number is already registered.');
  }
}

function artistPhoneAvailable_(phone) {
  const value = clean_(phone);
  if (!value) return;

  const existing = getRows_('Artists').find(function (row) {
    return clean_(row.phone) === value;
  });

  if (existing) {
    throw apiError_(409, 'Phone number is already registered as an artist.');
  }
}

function ownerProduct_(row, auth) {
  if (!row) throw apiError_(404, 'Product not found.');
  if (Number(row.sellerId) !== auth.accountId || String(row.sellerType) !== auth.accountType) {
    throw apiError_(403, 'You do not own this product.');
  }
}

function clean_(value) {
  return String(value || '').trim();
}

function email_(value) {
  return String(value || '').trim().toLowerCase();
}

function jsonArray_(value) {
  if (value === null || value === undefined || value === '') return [];
  if (Array.isArray(value)) return value;
  if (typeof value === 'object') return [];
  const text = String(value).trim();
  if (!text) return [];
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) return parsed;
    // Legacy rows may contain a single URL instead of a JSON array.
    if (typeof parsed === 'string' && parsed.trim()) return [parsed.trim()];
    return [];
  } catch (error) {
    // Support a single legacy URL, but never treat arbitrary malformed JSON as an image.
    if (/^https?:\/\//i.test(text)) return [text];
    return [];
  }
}

function now_() {
  return Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
}

function formatIstDate_(date) {
  return Utilities.formatDate(date, 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
}

function parseIstDate_(value) {
  if (value instanceof Date) return value;
  const text = String(value || '').trim();
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2}):(\d{2})$/);
  if (match) {
    return new Date(text.replace(' ', 'T') + '+05:30');
  }
  const parsed = new Date(text);
  return isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

function passwordHash_(password, salt) {
  const input = String(salt) + '::' + String(password);
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    input,
    Utilities.Charset.UTF_8
  );

  return digest.map(function (byte) {
    const value = byte < 0 ? byte + 256 : byte;
    return ('0' + value.toString(16)).slice(-2);
  }).join('');
}

function randomToken_() {
  return Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
}

function normalizePath_(path) {
  let result = String(path || '/').trim();
  if (!result.startsWith('/')) result = '/' + result;

  result = result.replace(/\/+/g, '/');

  if (result.length > 1 && result.endsWith('/')) {
    result = result.substring(0, result.length - 1);
  }

  return result;
}

function response_(data) {
  return ContentService.createTextOutput(
    JSON.stringify({
      success: true,
      data: data
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function errorResponse_(message, code) {
  return ContentService.createTextOutput(
    JSON.stringify({
      success: false,
      error: {
        code: Number(code) || 500,
        message: message
      }
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

function apiError_(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function testEmailPermission() {
  MailApp.sendEmail(
    'ecoloopp2026@gmail.com',
    'EcoLoop OTP Test',
    'This is a test email from EcoLoop Apps Script.'
  );

  return 'Email sent successfully';
}

/**
 * Gemini-powered EcoLoop support chat.
 *
 * Request:
 * POST /ai/chat
 * {
 *   "token": "<EcoLoop session token>",
 *   "message": "How do donations work?",
 *   "history": [
 *     {"role": "user", "text": "Hello"},
 *     {"role": "assistant", "text": "Hi! How can I help?"}
 *   ]
 * }
 *
 * The API key is stored in Script Properties as GEMINI_API_KEY.
 * Chat messages are sent to Gemini but are not written to Google Sheets here.
 */

/**
 * Gemini-powered EcoLoop support chat.
 *
 * POST /ai/chat
 * {
 *   "token": "<EcoLoop session token>",
 *   "message": "How do donations work?",
 *   "history": [
 *     {"role": "user", "text": "Hello"},
 *     {"role": "assistant", "text": "Hi! How can I help?"}
 *   ]
 * }
 *
 * API key is stored in Script Properties as GEMINI_API_KEY.
 * Chat messages are not written to Google Sheets here.
 */

/**
 * Fast EcoLoop AI Support.
 * POST /ai/chat
 *
 * Script Property: GEMINI_API_KEY
 * Uses existing EcoLoop authentication.
 */


/**
 * Returns the latest 50 saved AI messages for the authenticated account.
 * GET /ai/history
 */
function aiChatHistoryGet_(token) {
  const auth = requireAuth_(token);
  const sheet = aiChatHistorySheet_();
  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return { messages: [], hasMore: false };
  }

  // Only scan a bounded tail of the sheet to avoid slow reads as it grows.
  const maxScan = 2000;
  const firstRow = Math.max(2, lastRow - maxScan + 1);
  const rowCount = lastRow - firstRow + 1;
  const values = sheet.getRange(
    firstRow,
    1,
    rowCount,
    sheet.getLastColumn()
  ).getValues();

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const index = {};
  headers.forEach(function (header, i) {
    index[String(header)] = i;
  });

  const matching = [];
  values.forEach(function (row) {
    if (
      String(row[index.accountType] || '') !== String(auth.accountType) ||
      String(row[index.accountId] || '') !== String(auth.accountId)
    ) {
      return;
    }

    const role = String(row[index.role] || '');
    const message = String(row[index.message] || '');
    if (!message || (role !== 'user' && role !== 'assistant')) return;

    matching.push({
      id: String(row[index.chatMessageId] || ''),
      role: role,
      text: message,
      createdAt: String(row[index.createdAt] || '')
    });
  });

  const messages = matching.slice(-50);
  return {
    messages: messages,
    hasMore: matching.length > messages.length
  };
}


/**
 * Clears only the authenticated account's AI conversation.
 * DELETE /ai/history
 */
function aiChatHistoryClear_(token) {
  const auth = requireAuth_(token);
  const sheet = aiChatHistorySheet_();
  const lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return { cleared: true, deletedCount: 0 };
  }

  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const index = {};
  headers.forEach(function (header, i) {
    index[String(header)] = i;
  });

  const rowCount = lastRow - 1;
  const values = sheet.getRange(2, 1, rowCount, sheet.getLastColumn()).getValues();
  const rowsToDelete = [];

  values.forEach(function (row, i) {
    if (
      String(row[index.accountType] || '') === String(auth.accountType) &&
      String(row[index.accountId] || '') === String(auth.accountId)
    ) {
      rowsToDelete.push(i + 2);
    }
  });

  // Delete from bottom to top so row indexes remain valid.
  rowsToDelete.reverse().forEach(function (rowNumber) {
    sheet.deleteRow(rowNumber);
  });

  return {
    cleared: true,
    deletedCount: rowsToDelete.length
  };
}


/**
 * Saves a user/assistant pair atomically to the AI_Chat_History sheet.
 */

/**
 * Creates/repairs the chat-history sheet on demand without touching other data.
 */
function aiChatHistorySheet_() {
  return ensureSheet_(
    spreadsheet_(),
    'AI_Chat_History',
    DB.AI_Chat_History
  );
}


function testRazorpayCredentials() {
  const result = razorpayRequest_('get', 'payments?count=1');

  Logger.log(JSON.stringify({
    success: true,
    message: 'Razorpay API authentication succeeded.',
    paymentsReturned: Array.isArray(result.items) ? result.items.length : 0
  }));

  return 'Razorpay credentials verified successfully.';
}


// ===========================================================================
// ECOLOOP SPEED + FIXES (merged into this file)
// Functions below replace the earlier versions of the same functions.
// - Spreadsheet opened once per request; each sheet read once per request
//   (cleared on write). Row writes re-check the live row; new IDs read live.
// - Session lastUsedAt written at most every 15 minutes.
// - GET /products cached 60 seconds, refreshed on any catalogue change.
// - Unpaid Razorpay checkouts older than 60 minutes release their stock
//   (never when Razorpay shows a payment). Run installReservationCleanupTrigger
//   once from the editor to also run this every 15 minutes.
// - Artist order status only moves forward; no cancel after shipping.
// - Product create/edit validation; artist photo removal on edit works.
// - AI chat: minimal thinking, model fallback, 512-token answers, accurate
//   EcoLoop facts, chat saved without waiting for the script lock.
// - Online checkout creates the orders and the Razorpay order in one request.
// - GET /health returns "performancePatch": "3" when this version is live.
// ===========================================================================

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
