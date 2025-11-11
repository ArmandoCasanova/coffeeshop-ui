export const URL_PATHS = {
  AUTH: {
    VERIFY_CODE: "/auth/verification-code",
    LOGIN: "/auth/signin",
    SIGN_UP: "/auth/signup",
    CHANGE_PASSWORD: "/auth/password-change-request",
    RESEND_VERIFICATION_CODE: "/auth/resend-verification-code",
    LOGOUT: "/auth/logout",
    VERIFY_PASSWORD_RESET_CODE: "/auth/verification-password-reset-code",
    RESET_PASSWORD: "/auth/password-reset",
  },
  PRODUCTS: {
    GET_ALL: "/products",
    GET_BY_ID: (id: string) => `/products/${id}`,
    SEARCH: "/products/search",
    GET_POPULAR: "/products/popular/list",
    GET_USER_FAVORITES: (userId: string) => `/products/favorites/user/${userId}`,
    GET_POPULAR_CATEGORIES: "/products/categories/popular",
  },
  PAYMENTS:{
    CREATE_PAYMENT_INTENT: "/payment/create-payment-intent",
    CREATE_SETUP_INTENT: "/payment/create-setup-intent",
    LIST_PAYMENT_METHODS: "/payment/list-payment-methods",
    PAY_WITH_SAVED_METHOD: "/payment/pay-with-saved-method",
    DELETE_PAYMENT_METHOD: "/payment/delete-payment-method",
  },
  USERS: {
    GET_PROFILE: (userId: string) => `/users/${userId}/profile`,
    UPDATE_PROFILE: (userId: string) => `/users/${userId}/profile`,
    GET_POINTS: (userId: string) => `/users/${userId}/points`,
    CHANGE_PASSWORD: (userId: string) => `/users/${userId}/change-password`,
  },
  ORDERS: {
    CREATE: "/orders",
    GET_MY_ORDERS: "/orders/me",
    GET_BY_ID: (id: string) => `/orders/${id}`,
    UPDATE_STATUS: (id: string) => `/orders/${id}/status`,
    UPDATE_PAYMENT_TYPE: (id: string) => `/orders/${id}/payment-type`,
    CONFIRM_PAYMENT: (id: string) => `/orders/${id}/confirm-payment`,
  },
  PROMOTIONS: {
    GET_ALL: "/promotions",
    GET_BY_ID: (id: string) => `/promotions/${id}`,
    VALIDATE: "/promotions/validate",
  },
  POINTS: {
    GET_CONFIG: "/points/config",
    GET_ALL_CONFIGS: "/points/config/all",
    CREATE_CONFIG: "/points/config",
    UPDATE_CONFIG: (id: string) => `/points/config/${id}`,
  },
  NOTIFICATIONS: {
    GET_MY: "/notifications",
    CREATE: "/notifications",
    MARK_READ: "/notifications/mark-read",
    MARK_ALL_READ: "/notifications/mark-all-read",
    DELETE: (id: string) => `/notifications/${id}`,
  }
};
