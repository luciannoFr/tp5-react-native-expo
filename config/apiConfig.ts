export const API_CONFIG = {
    BASE_URL: 'https://52ve8mm1q0ra.share.zrok.io',
    ENDPOINTS: {
      REGISTER: '/register',
      RECOGNIZE: '/recognize',
    },
    HEADERS: {
      SKIP_ZROK_INTERSTITIAL: 'skip_zrok_interstitial',
    },
    TIMEOUTS: {
      DEFAULT: 30000,
      UPLOAD: 60000,
    },
    IMAGE_CONFIG: {
      QUALITY: 0.8,
      MAX_WIDTH: 1024,
      MAX_HEIGHT: 1024,
      FORMAT: 'jpeg',
    },
  } as const;
  
  export default API_CONFIG;