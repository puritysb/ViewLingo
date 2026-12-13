const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const locales = { 'en-US': 'index.html', ko: 'ko/index.html', ja: 'ja/index.html', 'zh-Hans': 'zh-hans/index.html', 'zh-Hant': 'zh-hant/index.html' };
const badges = {
    'en-US': 'en-us', 'en-GB': 'en-gb', ko: 'ko-kr', ja: 'ja-jp',
    'zh-Hans': 'zh-cn', 'zh-Hant': 'zh-hk', 'de-DE': 'de-de', 'fr-FR': 'fr-fr',
    'es-ES': 'es-es', 'es-MX': 'es-mx', 'pt-BR': 'pt-br', ru: 'ru-ru', th: 'th-th', vi: 'vi-vn'
};
const mediaRoot = 'assets/acquisition/20261029-localized';
const manifest = JSON.parse(fs.readFileSync(`${mediaRoot}/manifest.json`, 'utf8'));

test('all homepage locales lead with the evergreen work and subtitle demo', () => {
    const showcase = fs.readdirSync('assets/showcase');
    assert.equal(showcase.length, 14);
    for (const locale of showcase) {
        const file = locales[locale] || `${locale.toLowerCase()}/index.html`;
        const html = fs.readFileSync(file, 'utf8');
        const sources = [...html.matchAll(/<source src="([^"]+)"/g)].map(match => match[1]);
        assert.equal(sources[0], `/assets/showcase/${locale}/screen-translation.mp4`, file);
        assert.equal(sources.length, locales[locale] ? 2 : 1, file);
        assert(html.includes('id="real-demo"'), file);
        assert(!html.includes('href="#real-demo"'), file);
        assert(!sources.some(src => src.includes('/showreel.mp4')), file);
        if (locales[locale]) {
            assert(html.indexOf('id="real-demo"') < html.indexOf('class="acquisition-details"'), file);
            assert.equal(sources[1], `/assets/acquisition/20261027/${locale}/gameplay.mp4`, file);
            assert(html.includes(`href="/releases/viewlingo-3-0#${locale}"`), file);
        }
        assert(!html.includes('20261028-v3/'), file);
        for (const match of html.matchAll(/(?:src|poster)="([^"]+)"/g)) {
            const url = match[1].split('?')[0];
            if (!url.startsWith('http') && !url.startsWith('data:')) {
                assert(fs.existsSync(url.startsWith('/') ? path.resolve(url.slice(1)) : path.resolve(path.dirname(file), url)), `${file}: missing ${url}`);
            }
        }
    }
});

test('all homepages use the shared design and an accessible Mac App Store badge', () => {
    for (const [locale, badge] of Object.entries(badges)) {
        const file = locales[locale] || `${locale.toLowerCase()}/index.html`;
        const html = fs.readFileSync(file, 'utf8');
        for (const css of ['home.css', 'common.css', 'acquisition.css', 'store-badge.css']) {
            assert(html.includes(`css/${css}`), `${file}: ${css}`);
        }
        assert(html.includes('class="container acquisition-layout"'), file);
        assert(html.includes('class="language-select"'), file);
        const links = [...html.matchAll(/<a class="store-badge" href="(https:\/\/apps\.apple\.com\/[^"]*id6749508592[^"]*)">([^]*?)<\/a>/g)];
        assert.equal(links.length, 1, file);
        assert(links[0][2].includes(`src="/assets/apple-store-badges/${badge}.svg"`), file);
        assert.match(links[0][2], /height="40" alt="[^"]+"/, file);
        assert.match(html, locales[locale] ? /<p class="section-intro">[^<]*DeepL[^<]*OpenAI/ : /<p class="compatibility">[^<]*DeepL[^<]*OpenAI/, file);
    }
    const traditionalChinese = fs.readFileSync('assets/apple-store-badges/zh-hk.svg', 'utf8');
    assert(traditionalChinese.includes('Badge_CNTC'));
});

test('the version history links to clearly labelled 3.0 archival videos and screenshots', () => {
    const file = 'releases/viewlingo-3-0.html';
    const html = fs.readFileSync(file, 'utf8');
    assert(fs.readFileSync('CHANGELOG.md', 'utf8').includes('https://viewlingo.foundby.kr/releases/viewlingo-3-0'));
    for (const locale of Object.keys(locales)) {
        assert(html.includes(`id="${locale}"`), locale);
        for (const name of ['showreel.mp4?v=2026102903','use-cases.mp4','poster.jpg','use-cases-poster.jpg','settings.jpg?v=2026102903']) {
            assert(html.includes(`/${mediaRoot}/${locale}/${name}`), `${locale}: ${name}`);
        }
    }
});

test('published localized showreels and settings match their reviewed manifest', () => {
    assert.deepEqual(manifest.map(row => row.locale).sort(), Object.keys(locales).sort());
    for (const row of manifest) {
        const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
        assert.equal(digest(row.showreel), row.sha256, row.locale);
        assert.equal(digest(row.settings), row.settingsSHA256, row.locale);
        assert.equal(digest(`${mediaRoot}/${row.locale}/poster.jpg`), row.posterSHA256, row.locale);
        assert.equal(row.fullDecodePassed, true);
        assert.equal(row.brandName, 'ViewLingo');
        assert.equal(row.editorialBrandLabel, 'ViewLingo 3.0');
        assert.equal(row.width, 1920);
        assert.equal(row.height, 1080);
        assert(row.duration >= 26.9 && row.duration < 28, row.locale);
        assert.deepEqual(row.segments[1].sourceRange, row.locale === 'ja' ? [2.5, 10] : [0.3, 7.8]);
        assert(row.segments.at(-1).scope.includes(row.locale));
    }
});

test('all localized homepages load the shared media viewer and updated interactive demo', () => {
    for (const file of Object.values(locales)) {
        const html = fs.readFileSync(file, 'utf8');
        for (const asset of ['js/media.js', 'js/common.js', 'css/common.css', 'css/acquisition.css', 'assets/demo-interactive.js', 'assets/demo-interactive.css']) {
            const revision = asset === 'css/acquisition.css' ? '2026121301' : asset === 'css/common.css' ? '2026112903' : asset === 'js/common.js' ? '2026110802' : '2026102902';
            assert(html.includes(`${asset}?v=${revision}`), `${file}: ${asset}`);
        }
    }
});

test('restored use-case montages match reviewed files and exclude obsolete privacy endings', () => {
    const montage = JSON.parse(fs.readFileSync(`${mediaRoot}/use-cases-manifest.json`, 'utf8'));
    assert.deepEqual(montage.assets.map(row => row.locale).sort(), Object.keys(locales).sort());
    for (const row of montage.assets) {
        assert.equal(row.file, `${mediaRoot}/${row.locale}/use-cases.mp4`);
        const bytes = fs.readFileSync(row.file);
        assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), row.sha256, row.locale);
        assert.equal(bytes.length, row.bytes, row.locale);
        assert.equal(row.old_privacy_and_brand_ending_excluded, true, row.locale);
        assert(row.selected_end_seconds >= 15, row.locale);
        assert.equal(row.source_duration_seconds - row.selected_end_seconds, 4.75, row.locale);
        assert(row.preserved_source_video_packets > 0, row.locale);
    }
});
