const STORAGE_KEY = "kanggao-admin-token";

export const getStoredToken = () => {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage.getItem(STORAGE_KEY);
};

export const setStoredToken = (token: string) => {
  window.localStorage.setItem(STORAGE_KEY, token);
};

export const clearStoredToken = () => {
  window.localStorage.removeItem(STORAGE_KEY);
};
