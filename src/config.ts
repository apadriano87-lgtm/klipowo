import {
  AFFILIATE_URL,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  PROMO_CODE,
  PUBLISHER_ADDRESS,
  PUBLISHER_NAME,
  SITE_NAME,
  SITE_URL,
} from '../site.config.mjs';

function assertHttps(value: string, name: string) {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} is not a valid URL: ${value}`);
  }
  if (url.protocol !== 'https:') {
    throw new Error(`${name} must use https: ${value}`);
  }
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    throw new Error(`${name} must not have a trailing slash: ${value}`);
  }
}

assertHttps(SITE_URL, 'SITE_URL');
assertHttps(AFFILIATE_URL, 'AFFILIATE_URL');

if (!PROMO_CODE.trim()) {
  throw new Error('PROMO_CODE is empty');
}

export {
  AFFILIATE_URL,
  CONTACT_EMAIL,
  CONTENT_UPDATED,
  PROMO_CODE,
  PUBLISHER_ADDRESS,
  PUBLISHER_NAME,
  SITE_NAME,
  SITE_URL,
};

export const AFFILIATE_HOST = new URL(AFFILIATE_URL).hostname.replace(/^www\./, '');

export function absolute(pathname: string) {
  return new URL(pathname, SITE_URL).href;
}

export function jsonScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
