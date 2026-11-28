export const THEME_STORAGE_KEY = "ll_theme";

export type ThemeMode = "light" | "dark";

/** Runs before paint to avoid light flash when user chose dark (same key as legacy site). */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}")||"light";document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;