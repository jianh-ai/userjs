// ==UserScript==
// @name         萌娘百科优化
// @namespace    https://github.com/jianh-ai
// @homepage     https://github.com/jianh-ai/userjs
// @version      1.9.4
// @description  
// @author       
// @match        *://*.moegirl.org.cn/*
// @icon         https://raw.githubusercontent.com/jianh-ai/userjs/main/moegirl/icon.png
// @grant        GM_addStyle
// @run-at       document-start
// @inject-into  page
// @downloadURL  https://raw.githubusercontent.com/jianh-ai/userjs/main/moegirl/user.js
// @updateURL    https://raw.githubusercontent.com/jianh-ai/userjs/main/moegirl/meta.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        /* 通知 */
        .n-notification-container,
        .n-message-container {
            display: none !important;
        }

        /* 弹窗 */
        /* 隐藏背景图片和叠加遮罩，保留背景容器 */
        #moe-global-background,
        #moe-global-background-mask,
        #moe-global-background-dark-mode-mask {
            display: none !important;
        }

        #moe-open-in-app {
            display: none !important;
        }

        a[href*="utm_source=moeskin_header"] {
            display: none !important;
        }

        /* 广告类名 */
        [class*="stevrhgmNo"],
        [class*="moe-card"][class*="X-"],
        [class*="n-marquee"] {
            display: none !important;
        }

        /* 带背景外的推广广告 */
        [style*="--background-url"] {
            display: none !important;
        }

        /* 谷歌广告 */
        ins.adsbygoogle {
          display: none !important;
        }
        #google-anno-sa {
          display: none !important;
        }

        /* 全屏广告 */
        ._01T-L5Cj4R_ahlcen {
            display: none !important;
        }
        body {
            overflow: auto !important;
        }

        /* 默认浅色背景 */
        html,
        body {
            background-color: var(--theme-background-color) !important;
        }
    `);


    const selector = 'ins.adsbygoogle.adsbygoogle-noablate';

    function removeAds() {
        document.querySelectorAll(selector).forEach(el => {
            el.remove();
        });
    }

    removeAds();

    const observer = new MutationObserver(removeAds);

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });


    const page = typeof unsafeWindow === 'undefined' ? window : unsafeWindow;
    const stateKey = Symbol.for('local.moegirl.adListener');
    if (page[stateKey]) return;
    page[stateKey] = true;

    const blockedHosts = new Set([
        'momor.tmall.com',
        'detail.tmall.com',
        'aivonix.top',
    ]);

    function getHost(value) {
        try {
            return new URL(String(value || ''), page.location.href).hostname.toLowerCase();
        } catch (_) {
            return '';
        }
    }

    function isBlockedUrl(value) {
        return blockedHosts.has(getHost(value));
    }

    // Block only the known ad destinations. Other window.open calls keep their
    // original browser behavior.
    const nativeOpen = page.open;
    if (typeof nativeOpen === 'function') {
        page.open = function (url, ...args) {
            if (isBlockedUrl(url)) return null;
            return Reflect.apply(nativeOpen, this, [url, ...args]);
        };
    }

    // This is a narrow replacement for the original broad addEventListener
    // patch. It prevents only Insight's delegated ad handler from being added.
    const EventTargetCtor = page.EventTarget;
    const nativeAddEventListener = EventTargetCtor?.prototype?.addEventListener;
    if (EventTargetCtor && typeof nativeAddEventListener === 'function') {
        function isInsightClickHandler(listener) {
            if (typeof listener !== 'function') return false;

            let source = '';
            try {
                source = Function.prototype.toString.call(listener);
            } catch (_) {
                return false;
            }

            return /window\s*\.\s*open/.test(source) && /links[_$]?to/i.test(source);
        }

        EventTargetCtor.prototype.addEventListener = function (type, listener, options) {
            if (type === 'click' && isInsightClickHandler(listener)) return;
            return nativeAddEventListener.call(this, type, listener, options);
        };
    }

    // Catch ordinary anchor navigation as well as window.open-based ads.
    page.document.addEventListener('click', (event) => {
        const target = event.target;
        const link = target && target.closest ? target.closest('a') : null;
        if (!link || !isBlockedUrl(link.href)) return;

        event.preventDefault();
        event.stopImmediatePropagation();
    }, true);

})();