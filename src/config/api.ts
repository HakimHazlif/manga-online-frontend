// TODO: remove URL_API
export const URL_API = process.env.API_URL_BASE;
export const API_BASE = process.env.API_URL_BASE;

type ServerApis = {
  AUTH: {
    REFRESH: string;
  };
  MANGA: string;
  CHAPTERS: string;
};

export const SERVER_API: ServerApis = {
  AUTH: {
    REFRESH: `${API_BASE}/auth/refresh`,
  },
  MANGA: `${API_BASE}/manga`,
  CHAPTERS: `${API_BASE}/chapters`,
};
