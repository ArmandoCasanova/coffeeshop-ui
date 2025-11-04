export const URL_PATHS = {
  AUTH: {
    VERIFY_CODE: "/auth/verification-code",
    LOGIN: "/auth/signin",
    SIGN_UP: "/auth/signup",
    CHANGE_PASSWORD: "/auth/password-change-request",
    RESEND_VERIFICATION_CODE: "/auth/resend-verification-code",
  },
  PRODUCTS: {
    GET_ALL: "/products",
    GET_BY_ID: (id: string) => `/products/${id}`,
    SEARCH: "/products/search",
    GET_POPULAR: "/products/popular/list",
    GET_USER_FAVORITES: (userId: string) => `/products/favorites/user/${userId}`,
    GET_POPULAR_CATEGORIES: "/products/categories/popular",
  },
  USERS: {
    GET_PROFILE: (userId: string) => `/api/v1/users/${userId}/profile`,
    UPDATE_PROFILE: (userId: string) => `/api/v1/users/${userId}/profile`,
    GET_POINTS: (userId: string) => `/api/v1/users/${userId}/points`,
    CHANGE_PASSWORD: (userId: string) => `/api/v1/users/${userId}/change-password`,
  },
  ORDERS: {
    CREATE: "/orders",
    GET_MY_ORDERS: "/orders/me",
    GET_BY_ID: (id: string) => `/orders/${id}`,
    UPDATE_STATUS: (id: string) => `/orders/${id}/status`,
    UPDATE_PAYMENT_TYPE: (id: string) => `/orders/${id}/payment-type`,
  },
  PROMOTIONS: {
    GET_ALL: "/promotions",
    GET_BY_ID: (id: string) => `/promotions/${id}`,
    VALIDATE: "/promotions/validate",
  }
};
