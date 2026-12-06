export const THEME_STORAGE_KEY = "searchlight-theme";

// Runs in <head> before the first paint: applies the saved choice, otherwise
// the device setting, and keeps following the device until the visitor picks
// a theme with the toggle.
export const themeInitScript = `(function(){try{var d=document.documentElement,k=${JSON.stringify(THEME_STORAGE_KEY)},m=window.matchMedia("(prefers-color-scheme: dark)");function saved(){var t=localStorage.getItem(k);return t==="light"||t==="dark"?t:null}d.dataset.theme=saved()||(m.matches?"dark":"light");m.addEventListener("change",function(e){if(!saved())d.dataset.theme=e.matches?"dark":"light"})}catch(e){}})()`;
