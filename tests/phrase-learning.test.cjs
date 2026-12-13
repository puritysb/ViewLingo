const {readFileSync} = require('node:fs');
const {test} = require('node:test');
const assert = require('node:assert/strict');

const locales = ['', 'ko/', 'ja/', 'th/', 'zh-hans/', 'zh-hant/', 'de-de/',
  'en-gb/', 'es-es/', 'es-mx/', 'fr-fr/', 'pt-br/', 'ru/', 'vi/'];

for (const locale of locales) {
  test(`${locale || 'en-US/'} links directly to an evergreen learning workflow`, () => {
    const source = readFileSync(`${locale}index.html`, 'utf8');
    const hero = source.match(/<section class="hero acquisition-hero">[\s\S]*?<\/section>/);
    assert.ok(hero);
    assert.match(hero[0], /class="acquisition-learning-link"><a href="#learn">/);
    const learn = source.match(/<section class="acquisition-steps phrase-learning" id="learn"[\s\S]*?<\/section>/);
    assert.ok(learn);
    assert.match(source.slice(hero.index + hero[0].length, learn.index), /^\s*$/);
    assert.equal((learn[0].match(/<h3>/g) || []).length, 3);
    assert.match(learn[0], /class="phrase-learning-note"/);
    assert.match(learn[0], /https:\/\/viewlingo\.foundby\.kr\/CHANGELOG/);
    assert.doesNotMatch(source, /data-release-version=|ViewLingo\s+\d+\.\d+\.\d+/);
  });
}
