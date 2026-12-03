const assert = require('node:assert/strict');
const test = require('node:test');
const { SITE_URL, isSiteUrl, externalWebUrl } = require('../navigation.cjs');

test('the login, application pages and attachment frames share one trusted HTTPS origin', () => {
  for (const url of [SITE_URL, `${SITE_URL}login`, `${SITE_URL}api/attachments/1`, `${SITE_URL}#overview`, 'https://rongdianman.xyz:443/']) {
    assert.equal(isSiteUrl(url), true, url);
    assert.equal(externalWebUrl(url), null, url);
  }
});

test('other web origins can only be handed to the system browser', () => {
  for (const url of ['https://example.com/docs', 'https://rongdianman.xyz.example.com/', 'https://sub.rongdianman.xyz/', 'https://rongdianman.xyz:444/', 'http://rongdianman.xyz/', 'http://example.com/docs']) {
    assert.equal(isSiteUrl(url), false, url);
    assert.equal(externalWebUrl(url), url);
  }
});

test('credentials, local files, non-web schemes and malformed URLs cannot pass either boundary', () => {
  for (const url of [
    'https://name:pass@rongdianman.xyz/', 'https://rongdianman.xyz@example.com/',
    'https://@example.com/', 'https:///example.com', 'https://example.com/\r\n',
    'http://name:pass@example.com/', 'file:///C:/Windows/', 'javascript:alert(1)',
    'data:text/html,test', 'blob:https://rongdianman.xyz/id', '//rongdianman.xyz/', '', null,
  ]) {
    assert.equal(isSiteUrl(url), false, url);
    assert.equal(externalWebUrl(url), null, url);
  }
});
