// ==UserScript==
// @name         PicaWeb - ad
// @namespace    https://github.com/jianh-ai
// @homepage     https://github.com/jianh-ai/userjs
// @version      0.0.1
// @description  
// @author       
// @match        *://manhuapica.com/*
// @icon         https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/ad/icon.png
// @grant        GM_addStyle
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/ad/user.js
// @updateURL    https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/ad/meta.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        ._backdrop_1442m_29 {
            display: none !important;
        }

        html {
            overflow: auto !important;
            scrollbar-gutter: auto !important;
        }
    `);
})();