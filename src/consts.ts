// Site-wide metadata used by <Seo /> and the JSON-LD schema.
// Translated text (descriptions, labels, copy) lives in src/i18n/{en,tr,de}.ts.
export const SITE = {
	name: 'Center Automation',
	url: 'https://centerautomation.ai',
	logo: '/android-chrome-512x512.png',
	ogImage: '/og-image.png',
	themeColor: '#FFFFFF',
	email: 'info@centerautomation.ai',
	/**
	 * Where the "Get a demo" form posts. Leave empty to have the form open the visitor's
	 * email app with the request prefilled to `email`. To receive submissions directly,
	 * create a free form at Formspree (https://formspree.io) or a compatible service and
	 * paste its endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
	 */
	formEndpoint: '',
	/** Optional Cal.com / Calendly booking page, shown under the demo form when set. */
	bookingUrl: '',
} as const;
