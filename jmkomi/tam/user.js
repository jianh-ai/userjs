// ==UserScript==
// @name         18comic - bottom_tab
// @namespace    https://github.com/jianh-ai
// @homepage     https://github.com/jianh-ai/userjs
// @version      0.0.8
// @description  
// @author       
// @match        *://18comic.vip/*
// @match        *://jmcomic-zzz.one/*
// @match        *://comic18j-moco.work/*
// @match        *://comic18j-toto.com/*
// @icon         https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/tam/icon.png
// @grant        GM_addStyle
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/tam/user.js
// @updateURL    https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/tam/meta.js
// ==/UserScript==

(function () {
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

        }

        @media (prefers-color-scheme: dark) {
            :root {
                --glassMaterialBackground: var(--glassMaterialBackground-onDark);
                --glassMaterialBackground-default_IC: #0e0e0e;
                --glassMaterialInnerStrokeCombined: var(--glassMaterialInnerStrokeCombined-onDark);
                --glassMaterialShadowColor: var(--glassMaterialShadowColor-onDark);
            }
        }

        @media (max-width: 483px) {
            .ph-bottom {
                --navigation-border-color: var(--glassMaterialInnerStrokeCombined);
                --navigation-shadow-color: #0000001a;
                -webkit-backdrop-filter: saturate(220%) blur(16px);
               backdrop-filter: saturate(220%) blur(16px);
                background: var(--glassMaterialBackground);
                box-shadow: 0 10px 40px var(--glassMaterialShadowColor);
            }

            .ph-bottom {
                box-sizing: border-box !important;
                position: fixed !important;
                left: 21px !important;
                right: 21px !important;
                bottom: 21px !important;
                width: auto !important;
                height: 62px !important;
                min-height: 62px !important;
                margin: 0 !important;
                padding: 0 !important;
                border: 0.5px solid var(--navigation-border-color) !important;
                border-radius: 1000px !important;
            }

            .phpage-bottom:not(.switch-block) {
                --navigation-border-color: var(--glassMaterialInnerStrokeCombined);
                --navigation-shadow-color: #0000001a;
                -webkit-backdrop-filter: saturate(220%) blur(16px);
                backdrop-filter: saturate(220%) blur(16px);
                background: var(--glassMaterialBackground);
                box-shadow: 0 10px 40px var(--glassMaterialShadowColor);
            }

            .phpage-bottom:not(.switch-block) {
                box-sizing: border-box !important;
                position: fixed !important;
                left: 21px !important;
                right: 21px !important;
                bottom: 21px !important;
                width: auto !important;
                height: 62px !important;
                min-height: 62px !important;
                margin: 0 !important;
                padding: 0 !important;
                border: 0.5px solid var(--navigation-border-color) !important;
                border-radius: 1000px !important;
            }

            .ph-bottom ul {
                background: transparent !important;
            }

            .ph-bottom li {
                background: transparent !important;
                border-top: 0 !important;
            }

            .ph-bottom > ul {
                width: 100% !important;
                height: 100% !important;
                margin: 0 !important;
                align-items: center;
            }

            .ph-bottom > ul > li > a {
                box-sizing: border-box !important;
                display: flex !important;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                width: 100% !important;
                height: 54px !important;
                margin: 0 !important;
                padding: 6px 0 !important;
            }

            .ph-bottom > ul > li {
                display: flex !important;
                align-items: center;
                justify-content: center;
            }

            .ph-bottom > ul > li > a > .menu-circle {
                display: none !important;
            }

            .ph-bottom > ul > li > a > i {
                height: 28px !important;
                line-height: 28px;
            }

            .ph-bottom > ul > li > a > span {
                height: 12px !important;
                line-height: 12px;
            }

            .ph-bottom > ul > li > a > img[src*="/phicon/"] {
                height: 28px !important;
                margin: 0 0 2px !important;
            }

            .ph-bottom > ul > li > a > img[src*="/media/users/"] {
                height: 42px !important;
                margin: 0 !important;
            }

            .phpage-bottom:not(.switch-block) > ul {
                height: 100% !important;
                margin: 0 !important;
            }

            .phpage-bottom:not(.switch-block) > ul > li {
                display: flex !important;
                align-items: center;
                justify-content: center;
            }

            .phpage-bottom:not(.switch-block) > ul > li > a {
                box-sizing: border-box !important;
                display: flex !important;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                width: 100% !important;
                height: 54px !important;
                margin: 0 !important;
                padding: 6px 0 !important;
            }

            .phpage-bottom:not(.switch-block) > ul > li > a > i {
                height: 28px !important;
                margin-bottom: 2px !important;
                line-height: 28px;
            }

            .phpage-bottom:not(.switch-block) > ul > li > a > span {
                height: 12px !important;
                line-height: 12px;
            }
        }

        @media (prefers-contrast: more) {
            .ph-bottom {
                background: var(--glassMaterialBackground-default_IC) !important;
                -webkit-backdrop-filter: none !important;
                backdrop-filter: none !important;
            }

            .phpage-bottom:not(.switch-block) {
                background: var(--glassMaterialBackground-default_IC) !important;
                -webkit-backdrop-filter: none !important;
                backdrop-filter: none !important;
            }
        }
    `);
})();
