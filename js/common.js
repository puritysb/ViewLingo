/* ViewLingo shared behaviour: mobile navigation, language selector, smooth scroll.
   Loaded by public home, FAQ, privacy and guide pages. Optional website measurement is isolated in measurement.js. */

(function () {
    'use strict';

    // Only registered, non-personal campaign names may cross the store boundary.
    var CAMPAIGNS = ['vl_google_us_l01', 'vl_dg_us_01', 'vl_dg_qa_01', 'vl_qa_260913', 'vl_ly_jp_s01', 'vl_ly_jp_d01'];
    // Website routing metadata only, not pixel configuration or proof of Apple receipt.
    // Match explicitly registered public ad URLs exactly; never forward arbitrary UTMs/click IDs.
    var CHANNEL_ROUTES = [
        {source: 'meta', medium: 'paid_social', campaign: 'vl_meta_kr_awareness_20261104', content: 'screen_translation_a'},
        {source: 'kakao', medium: 'display', campaign: 'vl_kakao_kr_pc_cpm_20261105', content: 'icon_a'},
        // Prepared creative-specific routes. The existing icon_a route stays unchanged.
        // Unique campaign keys preserve fixed content through canonical internal links.
        {source: 'kakao', medium: 'display', campaign: 'vl_kakao_kr_sq_20261106', content: 'before_after_square_v2'},
        {source: 'kakao', medium: 'display', campaign: 'vl_kakao_kr_wide_20261106', content: 'before_after_wide_v2'},
        // Prepared Taiwan route; this does not publish or activate an ad.
        {source: 'google', medium: 'cpc', campaign: 'vl_google_tw_s01', content: 'screen_text_a'},
        // Prepared Taiwan Demand Gen route; canonical URL only, no new collector.
        {source: 'google', medium: 'display', campaign: 'vl_google_tw_d01', content: 'none'}
    ];
    // Preserve already published ad URLs while staying below Apple's 30-character limit.
    var LEGACY_DISPLAY = 'vl_ly_jp_macfan_display_20261030';
    function channelRoute(campaign) {
        return CHANNEL_ROUTES.filter(function (route) { return route.campaign === campaign; })[0];
    }
    function matchesUTM(current, route) {
        return ['source', 'medium', 'campaign', 'content'].every(function (key) {
            var values = current.searchParams.getAll('utm_' + key);
            return values.length === 1 && values[0] === route[key];
        });
    }
    function campaignForURL(currentURL) {
        var current = new URL(currentURL);
        var values = current.searchParams.getAll('campaign');
        if (values.length > 1) return '';
        var campaign = values.length === 1 ? values[0] : '';
        if (campaign === LEGACY_DISPLAY) { campaign = 'vl_ly_jp_d01'; }
        // Preserve the existing Google/Yahoo boundary and legacy normalization.
        if (CAMPAIGNS.indexOf(campaign) !== -1) return campaign;
        if (current.username || current.password || !/^https?:$/.test(current.protocol)) return '';
        var route = channelRoute(campaign);
        if (values.length) {
            if (!route) return '';
            var hasUTM = ['source', 'medium', 'campaign', 'content'].some(function (key) {
                return current.searchParams.has('utm_' + key);
            });
            return !hasUTM || matchesUTM(current, route) ? campaign : '';
        }
        var matched = CHANNEL_ROUTES.filter(function (item) { return matchesUTM(current, item); });
        return matched.length === 1 ? matched[0].campaign : '';
    }
    function campaignMetadata(currentURL) {
        var campaign = campaignForURL(currentURL);
        var route = channelRoute(campaign);
        if (route) return {source: route.source, medium: route.medium, campaign: campaign, content: route.content};
        var legacy = {
            vl_google_us_l01: ['google', 'cpc'], vl_dg_us_01: ['google', 'display'],
            vl_dg_qa_01: ['qa', 'test'], vl_qa_260913: ['qa', 'test'],
            vl_ly_jp_s01: ['yahoo', 'cpc'], vl_ly_jp_d01: ['yahoo', 'display']
        }[campaign];
        return legacy ? {source: legacy[0], medium: legacy[1], campaign: campaign, content: 'none'} :
            {source: 'unattributed', medium: 'none', campaign: 'web', content: 'none'};
    }
    function isQA(currentURL) {
        try {
            var input = currentURL || window.location;
            var url = new URL(typeof input === 'string' ? input : input.href);
            var host = typeof input === 'string' ? url.hostname : input.hostname || url.hostname;
            return host === 'localhost' || host === '127.0.0.1' ||
                url.searchParams.getAll('measurement_qa').indexOf('1') !== -1 ||
                /^\/ViewLingo\/qa-receiver(?:\/|$)/.test(url.pathname) ||
                url.searchParams.getAll('campaign').some(function (value) {
                    return value === 'vl_dg_qa_01' || value === 'vl_qa_260913';
                });
        } catch (_) { return true; } // An invalid test context must never enable a collector.
    }
    function internalPage(target, current) {
        if (target.origin === current.origin && target.hostname === 'viewlingo.foundby.kr') {
            var page = target.pathname.replace(/\/$/, '').replace(/\.html$/, '');
            return /^\/(?:index|guide|faq|privacy|featuring|translate-japanese-games-on-mac|feedback)?$/.test(page || '/') ||
                /^\/(?:ko|ja|zh-hans|zh-hant|en-gb|de-de|fr-fr|es-es|es-mx|pt-br|ru|th|vi)(?:\/(?:index|faq|privacy|feedback))?$/.test(page);
        }
        return target.origin === current.origin && (
            /^\/ViewLingo\/(?:index\.html|guide\.html|faq\.html|privacy\.html|featuring\.html|translate-japanese-games-on-mac\.html)?$/.test(target.pathname) ||
            /^\/ViewLingo\/(?:ko|ja|zh-hans|zh-hant)\/(?:index\.html|faq\.html|privacy\.html)?$/.test(target.pathname));
    }
    function storeURL(href, currentURL) {
        try {
            var url = new URL(href, currentURL);
            return url.origin === 'https://apps.apple.com' &&
                /^\/(?:[a-z]{2}\/)?app\/(?:apple-store\/)?id6749508592$/.test(url.pathname);
        } catch (_) { return false; }
    }
    function campaignLink(href, currentURL) {
        var current = new URL(currentURL);
        var campaign = campaignForURL(currentURL);
        if (href.charAt(0) === '#') {
            return href;
        }
        var target;
        try { target = new URL(href, current); } catch (error) { return href; }
        // QA is independent of campaign recognition, including campaign-less tests.
        if (isQA(currentURL) && internalPage(target, current)) {
            target.search = '';
            if (campaign) target.searchParams.set('campaign', campaign);
            target.searchParams.set('measurement_qa', '1');
            return target.href;
        }
        if (!campaign) return href;
        if (target.origin === 'https://apps.apple.com' &&
            /^\/(?:jp\/)?app\/(?:apple-store\/)?id6749508592$/.test(target.pathname)) {
            var storePath = target.pathname.indexOf('/jp/') === 0 ? '/jp/app/id6749508592' : '/app/apple-store/id6749508592';
            return 'https://apps.apple.com' + storePath + '?pt=128040795&ct=' + campaign + '&mt=12';
        }
        if (internalPage(target, current)) {
            // New channel routes carry only canonical public campaign metadata internally.
            if (channelRoute(campaign)) target.search = '';
            target.searchParams.set('campaign', campaign);
            return target.href;
        }
        return href;
    }

    // Node's built-in test runner can exercise URL boundaries without a browser or dependencies.
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { campaignLink: campaignLink, campaignForURL: campaignForURL, campaignMetadata: campaignMetadata, isQA: isQA, internalPage: internalPage };
    }
    if (typeof document === 'undefined') { return; }

    // Dynamic UI uses the same registered campaign boundary as static links.
    window.ViewLingoCampaign = {link: campaignLink, campaign: campaignForURL, metadata: campaignMetadata, isQA: isQA, internalPage: internalPage};

    var campaignOnly = document.currentScript && document.currentScript.hasAttribute('data-campaign-only');

    function setUpCampaignLinks() {
        document.querySelectorAll('a[href]').forEach(function (link) {
            if (!link.hasAttribute('download')) {
                var href = link.getAttribute('href');
                var updated = campaignLink(href, window.location.href);
                if (updated !== href) { link.setAttribute('href', updated); }
                if (isQA(window.location) && storeURL(updated, window.location.href)) {
                    // A fragment also blocks context-menu/new-tab navigation to the real store.
                    link.setAttribute('data-viewlingo-qa-store', updated);
                    link.setAttribute('href', '#viewlingo-qa-store');
                }
            }
        });
    }

    var LOCALES = ['ko', 'ja', 'zh-hans', 'zh-hant', 'en-gb', 'de-de', 'fr-fr', 'es-es', 'es-mx', 'pt-br', 'ru', 'th', 'vi'];

    /* 'en' at the site root, otherwise the locale directory we are inside.
       Works for /ViewLingo/ko/index.html and for the directory URL /ViewLingo/ko/. */
    function currentLocale() {
        var segments = window.location.pathname.split('/').filter(Boolean);
        for (var i = 0; i < segments.length; i++) {
            if (LOCALES.indexOf(segments[i]) !== -1) {
                return segments[i];
            }
        }
        return 'en';
    }

    function changeLanguage(path) {
        window.location.href = campaignLink(path, window.location.href);
    }

    function setUpLanguageSelector() {
        var selector = document.getElementById('languageSelector');
        if (!selector) {
            return;
        }
        var locale = currentLocale();
        selector.value = locale === 'en' ? '/' : '/' + locale + '/';
        selector.addEventListener('change', function () {
            changeLanguage(this.value);
        });
    }

    /* The menu button is created here so every page gets it by loading this
       file, without hand-editing each nav. */
    function setUpMobileMenu() {
        var nav = document.querySelector('header nav');
        var navLinks = document.querySelector('.nav-links');
        if (!nav || !navLinks || document.querySelector('.menu-toggle')) {
            return;
        }

        var toggle = document.createElement('button');
        toggle.className = 'menu-toggle';
        toggle.type = 'button';
        var menuLabels = { en: 'Navigation menu', ko: '탐색 메뉴', ja: 'ナビゲーションメニュー',
            'zh-hans': '导航菜单', 'zh-hant': '導覽選單' };
        toggle.setAttribute('aria-label', (nav.dataset && nav.dataset.menuLabel) || menuLabels[currentLocale()] || menuLabels.en);
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', navLinks.id || 'primary-navigation');
        toggle.innerHTML = '<span></span><span></span><span></span>';
        if (!navLinks.id) {
            navLinks.id = 'primary-navigation';
        }
        nav.insertBefore(toggle, navLinks);

        function close() {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }

        document.addEventListener('viewlingo:before-image-preview', function () {
            if (navLinks.classList.contains('active')) { close(); }
        });

        toggle.addEventListener('click', function (event) {
            event.stopPropagation();
            var open = navLinks.classList.toggle('active');
            toggle.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        });

        navLinks.addEventListener('click', function (event) {
            if (event.target.tagName === 'A') {
                close();
            }
        });

        document.addEventListener('click', function (event) {
            if (navLinks.classList.contains('active') && !nav.contains(event.target)) {
                close();
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navLinks.classList.contains('active')) {
                close();
                toggle.focus();
            }
        });

        // A mobile drawer must not leave desktop scrolling locked after resize.
        window.addEventListener('resize', function () {
            if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
                close();
            }
        });
    }

    function init() {
        setUpCampaignLinks();
        if (isQA(window.location) && document.addEventListener) {
            function inspectStore(e) {
                var link = e.target.closest && e.target.closest('a[href]');
                if (!link) return;
                var href = link.getAttribute && link.getAttribute('data-viewlingo-qa-store') || link.href;
                if (!storeURL(href, window.location.href)) return;
                e.preventDefault();
                // Only a fixed registered campaign can be shown in the local diagnostic.
                var diagnostic = campaignLink('https://apps.apple.com/app/apple-store/id6749508592?pt=128040795&ct=web&mt=12', window.location.href);
                if (document.createElement && document.body && document.getElementById) {
                    var output = document.getElementById('viewlingo-qa-store');
                    if (!output) {
                        output = document.createElement('output'); output.id = 'viewlingo-qa-store';
                        output.setAttribute('role', 'status'); document.body.appendChild(output);
                    }
                    output.textContent = 'QA: Store navigation blocked. Expected URL: ' + diagnostic;
                }
            }
            document.addEventListener('click', inspectStore, true);
            document.addEventListener('auxclick', inspectStore, true);
        }
        if (campaignOnly) { return; }
        setUpLanguageSelector();
        setUpMobileMenu();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
}());
