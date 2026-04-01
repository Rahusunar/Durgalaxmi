

import axios from "axios";
import i18n from "../../i18n";
import config from "../../config";
const BACKEND = config.BASE_URL;

const api = axios.create({
  baseURL: `${BACKEND}/api/`,
  timeout: 10000,
});

// attach language automatically
api.interceptors.request.use((config) => {
  const lang = localStorage.getItem("lang") || i18n.language || "en";

  config.params = {
    ...(config.params || {}),
    lang: lang
  };

  config.headers = {
    ...(config.headers || {}),
    "Accept-Language": lang
  };

  return config;
});

export { BACKEND };
export default api;