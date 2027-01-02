// ==UserScript==
// @name         18comic - ad
// @namespace    https://github.com/jianh-ai
// @homepage     https://github.com/jianh-ai/userjs
// @version      2.3.5
// @description  
// @author       
// @match        *://18comic.vip/*
// @match        *://jmcomic-zzz.one/*
// @match        *://comic18j-moco.work/*
// @match        *://comic18j-toto.com/*
// @icon         https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/ad/icon.png
// @grant        GM_addStyle
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/ad/user.js
// @updateURL    https://raw.githubusercontent.com/jianh-ai/userjs/main/jmkomi/ad/meta.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        body {
            padding-top: var(--nav-offset, 60px) !important;
            background-color: #FFFFFF !important;
        }

        /* 防止弹窗隐藏后导致页面无法滚动♡ */
        body.modal-open {
            overflow: auto !important;
            padding-right: 0 !important;
        }

        .navbar {
            top: 0 !important;
        }
        .top-nav {
             display: none !important;
        }

        /* 隐藏游戏导航项 */
        .ph-bottom.switch-group.visible-xs.visible-sm ul li:nth-child(1) {
            display: none !important;
        }

        #bouns-popup .bonus-modal {
            background-image: none !important;
        }

        /* 全屏广告 & 特定活动弹窗 */
        .modal-backdrop.in,
        #billboard-modal,
        #guide-modal,
        #fools-day-2024-modal,

        /* 首页顶部轮播 */
        .div-bf-pv,

        /* 首页底部广告 */
        .wrapper .hidden-lg,

        .mobile-ad,

        /* 底部悬浮广告 */
        [class*="_sticky2"],

        /* 漫画内广告 */
        div[data-group^="photo_center_games_"],

        /* 侧边 */
        .web-right-float-button,
        .float-right-daily,
        .float-right-image,
        .float_right .m-b-5:first-child,
        .float_right .m-b-5:nth-child(2),

        /* 图片中间广告 */
        .photo_center_div,

        [data-group="sticky2"],
        [data-group^="all_bottom"],
        [data-group^="album_related"],
        [data-group^="content_page"] {
            display: none !important;
        }

        .owl-carousel.partial-view {
            display: none !important;
        }

        div[data-group="board1"] {
            display: none !important;
        }

        .row > div[style*="margin-top: 30px;"] {
          margin-top: 0 !important;
        }

        .panel-heading > div[style*="height: 50px;"] {
          display: none !important;
          height: 0 !important;
        }
    `);
})();
