// ==UserScript==
// @name         Twitter image viewing enhancement
// @icon         https://twitter.com/favicon.ico
// @namespace    https://moe.best/
// @version      2.0.0
// @author       Jindai Kirin
// @include      https://x.com/*
// @include      https://twitter.com/*
// @license      MIT
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-end
// @downloadURL https://raw.githubusercontent.com/king1x32/compiledUserscripts/release/release/Twitter20image20viewing20enhancement.user.js
// @updateURL https://raw.githubusercontent.com/king1x32/compiledUserscripts/release/release/Twitter20image20viewing20enhancement.meta.js
// ==/UserScript==
(()=>{"use strict";let e=GM_getValue("enableDragToSwitch",!1);GM_registerMenuCommand("Drag to switch images",()=>{e=confirm(`Do you want to enable drag to switch images?\nCurrent: ${e?"Enabled":"Disabled"}\n\nPlease refresh to take effect after modification.`),GM_setValue("enableDragToSwitch",e)}),e&&GM_addStyle("img{-webkit-user-drag:none}");const t=e=>(e=>document.querySelector(`button[aria-label] > svg[data-icon="${e}"]`)?.parentElement)(e)?.click(),a=()=>t("icon-close-md"),i=()=>t("icon-arrow-left"),n=()=>t("icon-arrow-right"),s=e=>"IMG"==e.tagName&&e.baseURI.includes("/photo/");if(window.addEventListener("wheel",({deltaY:e,target:t})=>{(s(t)||"swipe-to-dismiss"===t.dataset.testid)&&(e<0?i():e>0&&n())},{capture:!0,passive:!0}),e){let e=0,t=0;window.addEventListener("mousedown",({clientX:a,clientY:i})=>{e=a,t=i},{capture:!0,passive:!0}),window.addEventListener("mouseup",({button:o,clientX:r,clientY:c,target:d})=>{if(0!==o||!s(d))return;const[l,u]=[r-e,c-t].map(Math.abs),g=r-e;l<=10&&u<=10&&a(),u<=l&&(g>0?i():g<0&&n())},{capture:!0,passive:!0})}else document.addEventListener("click",e=>{s(e.target)&&(a(),e.stopPropagation())},{capture:!0,passive:!0})})();