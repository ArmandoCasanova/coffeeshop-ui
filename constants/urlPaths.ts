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
  PAYMENTS:{
    CREATE_PAYMENT_INTENT: "/payment/create-payment-intent",
    CREATE_SETUP_INTENT: "/payment/create-setup-intent",
    LIST_PAYMENT_METHODS: "/payment/list-payment-methods",
    PAY_WITH_SAVED_METHOD: "/payment/pay-with-saved-method",
    DELETE_PAYMENT_METHOD: "/payment/delete-payment-method",
  }
};
