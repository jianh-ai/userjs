// ==UserScript==
// @name         PicaWeb - tab_bottom
// @namespace    https://github.com/jianh-ai
// @homepage     https://github.com/jianh-ai/userjs
// @version      0.0.1
// @description  
// @author       
// @match        *://manhuapica.com/*
// @icon         https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/tam/icon.png
// @grant        GM_addStyle
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/tam/user.js
// @updateURL    https://raw.githubusercontent.com/jianh-ai/userjs/main/bika/tam/meta.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        :root {
            color-scheme: light dark;

            --glassMaterialBackground: #f5f5f78c;
            --glassMaterialBackground-default_IC: #f2f2f2;
            --glassMaterialBackground-onLight: #f5f5f78c;
            --glassMaterialBackground-onDark: #26262899;

            --glassMaterialInnerStrokeCombined: #0000000d;
            --glassMaterialInnerStrokeCombined-onLight: #0000000d;
            --glassMaterialInnerStrokeCombined-onDark: #fff3;

            --glassMaterialShadowColor: #0000001a;
            --glassMaterialShadowColor-onLight: #0000001a;
            --glassMaterialShadowColor-onDark: #0003;

            --systemQuinary-onLight: #0000000d;
            --systemQuinary-onDark: #ffffff0d;
        }

        @media (prefers-color-scheme: dark) {
            :root {
                --glassMaterialBackground: var(--glassMaterialBackground-onDark);
                --glassMaterialBackground-default_IC: #0e0e0e;
                --glassMaterialInnerStrokeCombined: var(--glassMaterialInnerStrokeCombined-onDark);
                --glassMaterialShadowColor: var(--glassMaterialShadowColor-onDark);

                --systemQuinary-onLight: #0000000d;
                --systemQuinary-onDark: #ffffff0d;
            }
        }

        nav[data-page-bottom-nav] {
            --navigation-border-color-onLight: var(--systemQuinary-onLight);
            --navigation-border-color-onDark: var(--systemQuinary-onDark);
            --navigation-border-color: var(--navigation-border-color-onLight);
            --navigation-shadow-color: #0000001a;

            background: var(--glassMaterialBackground) !important;
            -webkit-backdrop-filter: var(--glassMaterialBackdropFilter, saturate(220%) blur(16px)) !important;
            backdrop-filter: var(--glassMaterialBackdropFilter, saturate(220%) blur(16px)) !important;
            box-shadow: 0 10px 40px var(--glassMaterialShadowColor) !important;
        }

        @media (prefers-color-scheme: dark) {
            nav[data-page-bottom-nav] {
                --navigation-shadow-color: #0003;
                --navigation-border-color: var(--navigation-border-color-onDark);
            }
        }

        nav[data-page-bottom-nav] {
            box-sizing: border-box !important;
            position: fixed !important;
            left: 21px !important;
            right: 21px !important;
            bottom: 21px !important;
            margin: 0 !important;
            border: 0.5px solid var(--navigation-border-color) !important;
            border-radius: 1000px !important;
        }
    `);
})();