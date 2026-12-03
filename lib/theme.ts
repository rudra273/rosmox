export type Appearance = "light" | "dark";

export const APPEARANCE_STORAGE_KEY = "rosmox-theme";

/* Runs synchronously in <head> before first paint to set html[data-appearance]
   from localStorage (or prefers-color-scheme) with zero theme flash. */
export const APPEARANCE_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  APPEARANCE_STORAGE_KEY,
)};var s=localStorage.getItem(k);var m=s==="light"||s==="dark"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.dataset.appearance=m;r.style.colorScheme=m;}catch(e){document.documentElement.dataset.appearance="dark";}})();`;
