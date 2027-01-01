/**
 * Klipowo — the only place that stores the affiliate link, promo code and domain.
 * Every page reads this file. Do not hardcode these values anywhere else.
 *
 * SITE_URL       Public origin for canonical URLs, Open Graph, sitemap and robots.
 *                No trailing slash. Placeholder domain until DNS is live.
 * AFFILIATE_URL  Submagic affiliate link. FirstPromoter link, fp_sid=web marks site traffic.
 * PROMO_CODE     Partner code. Leave empty until a real code exists: the promo box and
 *                all code/discount wording are then hidden.
 */

export const SITE_NAME = 'Klipowo';
export const SITE_URL = 'https://klipowo.pl';
export const AFFILIATE_URL = 'https://submagic.co/?via=adrian-99c6f8&fp_sid=web';
export const PROMO_CODE = '';

/** Additional affiliate programs and their real partner codes (registered 2027-01-01). */
export const PARTNER_TOOLS = {
  "quso": {
    "name": "quso.ai",
    "url": "https://quso.ai?via=blgahv",
    "pricingUrl": "https://quso.ai/pricing",
    "code": ""
  },
  "klap": {
    "name": "Klap",
    "url": "https://klap.app?via=adrian-plazinski",
    "pricingUrl": "https://klap.app/pricing",
    "code": "9WCKPVJM"
  },
  "revid": {
    "name": "Revid.ai",
    "url": "https://www.revid.ai/?via=klipowo",
    "pricingUrl": "https://www.revid.ai/pricing",
    "code": "KLIPOWO"
  }
};

/** Public contact. Not a Submagic support address. */
export const CONTACT_EMAIL = 'kontakt@klipowo.pl';

/**
 * Publisher identity for the privacy page. Leave blank until you can publish
 * a real name and address — the legal page then says they are not filled in,
 * instead of inventing a company.
 */
export const PUBLISHER_NAME = 'Adrian Płaziński';
export const PUBLISHER_ADDRESS = 'Grudziądz, Polska';

/** Shown on the legal page and used as sitemap lastmod. YYYY-MM-DD. */
export const CONTENT_UPDATED = '2026-12-10';

/**
 * Brevo form endpoint for the 50-hooks email field.
 * Leave empty until the form exists in Brevo: the page then explains that
 * the address is not sent, and the PDF stays a direct download.
 * When set, the form POSTs to this URL. The email input is named EMAIL.
 */
export const BREVO_ENDPOINT = '';
