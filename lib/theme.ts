export type Appearance = "light" | "dark";

export const APPEARANCE_STORAGE_KEY = "rosmox-theme";

/* Runs synchronously in <head> before first paint to set html.dark and
   html[data-appearance] from localStorage (or prefers-color-scheme) with zero flash. */
export const APPEARANCE_INIT_SCRIPT = `(function(){try{var k=${JSON.stringify(
  APPEARANCE_STORAGE_KEY,
)};var s=localStorage.getItem(k);var m=s==="light"||s==="dark"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.classList.toggle("dark",m==="dark");r.dataset.appearance=m;r.style.colorScheme=m;}catch(e){var r=document.documentElement;r.classList.add("dark");r.dataset.appearance="dark";}})();`;
