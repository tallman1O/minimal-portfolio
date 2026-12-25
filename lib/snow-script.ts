export const SNOW_STORAGE_KEY = "snow";

/**
 * Runs in <head> before first paint so the page never flashes from one palette
 * to the other. A saved choice wins; otherwise it snows from December to February.
 */
export const SNOW_INIT_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem("${SNOW_STORAGE_KEY}")}catch(e){}var m=new Date().getMonth();if(s?s==="on":m===11||m<2)document.documentElement.classList.add("snow")})()`;
