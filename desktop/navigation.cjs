const SITE_URL = 'https://rongdianman.xyz/';
const siteOrigin = new URL(SITE_URL).origin;

function parseWebUrl(value) {
  if (typeof value !== 'string' || /[\u0000-\u0020\u007f\\]/.test(value)) return null;
  const authority = /^https?:\/\/([^/?#]+)/i.exec(value)?.[1];
  if (!authority || authority.includes('@')) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function isSiteUrl(value) {
  return parseWebUrl(value)?.origin === siteOrigin;
}

function externalWebUrl(value) {
  const url = parseWebUrl(value);
  return url && url.origin !== siteOrigin ? url.href : null;
}

module.exports = { SITE_URL, isSiteUrl, externalWebUrl };
