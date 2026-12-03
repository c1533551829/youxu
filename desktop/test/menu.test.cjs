const assert = require('node:assert/strict');
const test = require('node:test');
const { externalWebUrl, isSiteUrl } = require('../navigation.cjs');
const { RELEASES_LATEST_URL, buildMenuTemplate } = require('../menu.cjs');

test('top-level application menu puts 设置 alongside 应用 and 编辑', () => {
  let refreshed = 0;
  let openedSettings = 0;
  let openedReleases = 0;
  const fakeWindow = { id: 1 };

  const template = buildMenuTemplate({
    refresh: (win) => { if (win === fakeWindow) refreshed += 1; },
    openSettings: (win) => { if (win === fakeWindow) openedSettings += 1; },
    openReleases: () => { openedReleases += 1; },
  });

  assert.deepEqual(template.map((item) => item.label), ['应用', '编辑', '设置']);

  const appMenu = template[0].submenu;
  appMenu[0].click(null, fakeWindow);
  assert.equal(refreshed, 1);

  const settingsMenu = template[2].submenu;
  assert.equal(settingsMenu[0].label, '打开设置');
  assert.equal(settingsMenu[0].accelerator, 'Ctrl+,');
  settingsMenu[0].click(null, fakeWindow);
  assert.equal(openedSettings, 1);

  settingsMenu[2].click(null, fakeWindow);
  assert.equal(openedReleases, 1);
});

test('GitHub releases URL stays external to open in the system browser', () => {
  assert.equal(RELEASES_LATEST_URL, 'https://github.com/c1533551829/youxu/releases/latest');
  assert.equal(isSiteUrl(RELEASES_LATEST_URL), false);
  assert.equal(externalWebUrl(RELEASES_LATEST_URL), RELEASES_LATEST_URL);
});
