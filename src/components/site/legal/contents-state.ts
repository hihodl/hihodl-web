/** Whether the reader keeps the list of contents closed. On this browser only. */
export const CONTENTS_KEY = "hold.legal.contents";

/** Runs before anything is drawn, so a closed list never flashes open. */
export const REMEMBER_CONTENTS = `try{if(localStorage.getItem(${JSON.stringify(CONTENTS_KEY)})==="closed")document.currentScript.parentElement.dataset.contents="closed"}catch(e){}`;
