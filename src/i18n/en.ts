// English copy. This file defines the shape every other language must follow (see `Dict`).
const en = {
	meta: {
		description:
			'Center Automation builds AI-powered automations that take repetitive work off your team’s plate. Get a demo and see your first workflow live in weeks.',
		ogImageAlt: 'Center Automation logo on a dark navy background',
	},

	layout: {
		skipToContent: 'Skip to content',
		menu: 'Menu',
		language: 'Language',
		cta: 'Get a demo',
		nav: {
			services: 'Services',
			platform: 'How we build',
			process: 'Process',
			why: 'Why us',
			faq: 'FAQ',
		},
		footer: {
			tagline: 'AI automation for teams that would rather do the work that matters.',
			services: 'Services',
			company: 'Company',
			contact: 'Contact',
			rights: 'All rights reserved.',
		},
	},

	home: {
		hero: {
			title: 'Busywork, automated.',
			lead: 'AI automations that take repetitive work off your team’s plate. Built inside the tools you already use, with your people approving every step until it’s proven.',
			secondary: 'See how we build',
			card: {
				caption: 'An automation at work · Sales',
				title: 'New inbound lead',
				tag: 'CRM',
				sub: 'Website form · Example run',
				// A sample run. Illustrative, not a customer case.
				run: [
					{ label: 'Lead researched', detail: 'Size, industry, fit' },
					{ label: 'Scored and routed', detail: 'High fit → Sales' },
					{ label: 'CRM updated', detail: 'Contact + deal' },
					{ label: 'Reply approved', detail: 'Sales rep' },
					{ label: 'Sent and logged', detail: 'Done' },
				],
			},
		},

		audiences: {
			title: 'Built for teams like yours.',
			items: [
				'Agencies and consultancies',
				'E-commerce brands',
				'Accounting and bookkeeping firms',
				'Real estate teams',
				'Clinics and practices',
				'B2B service companies',
				'SaaS startups',
				'Logistics and distribution',
				'Recruiting firms',
				'Property managers',
			],
			faqLink: 'Not sure you fit? Read the FAQ',
		},

		problem: {
			titleTop: 'More tools. More tabs.',
			titleBottom: 'Less time.',
			lead: 'More customers, more tools, more hours lost to copy and paste. Your team wasn’t hired for that. We fix it.',
			items: [
				{ pain: 'Your tools don’t talk to each other.', answer: 'We connect them, so data moves on its own and nobody re-types it.' },
				{ pain: 'You know AI could help, but not where to start.', answer: 'We rank your recurring tasks by hours saved and ease of build. Then we build the top one.' },
				{ pain: 'Past pilots never made it into daily work.', answer: 'We ship one working automation at a time and measure it against a baseline.' },
			],
		},

		platform: {
			title: 'One foundation for every automation.',
			lead: 'Triggers, AI, approvals and logs, built the same way every time. Click any part to see what it does.',
			talk: 'Talk to us',
			workflow: 'Center workflow',
			workflowSub: 'built, tested, documented',
			explore: 'Click another part to explore.',
			layers: {
				triggers: {
					title: 'Triggers',
					sub: 'Form, email, schedule, webhook',
					headline: 'Work starts the moment it arrives.',
					points: ['A new email, form, order or ticket starts the run', 'Scheduled jobs for daily and month-end work', 'Webhooks from any app with an API'],
				},
				ai: {
					title: 'AI steps',
					sub: 'Read, classify, extract, draft',
					headline: 'The repetitive thinking, done in seconds.',
					points: ['Read documents and pull out the fields you need', 'Sort and prioritise requests by your own rules', 'Draft replies and summaries in your tone'],
				},
				approvals: {
					title: 'Approvals',
					sub: 'Your team signs off',
					headline: 'You set the rules. Every automation follows them.',
					points: ['Approve or edit in Slack, Teams or email', 'Sensitive steps always need a person', 'Automations earn more autonomy as they prove reliable'],
				},
				actions: {
					title: 'Actions',
					sub: 'Update, send, file, notify',
					headline: 'Changes land where your team already works.',
					points: ['Update the CRM, accounting tool or spreadsheet', 'Send emails and messages from your own accounts', 'Create tasks and notify the right person'],
				},
				logs: {
					title: 'Logs and alerts',
					sub: 'Every run recorded',
					headline: 'Nothing happens out of sight.',
					points: ['A full history of what ran, when and why', 'Alerts when something fails or looks unusual', 'Monthly report of hours and cost saved'],
				},
				connections: {
					title: 'Connections',
					sub: 'Your apps and data',
					headline: 'Built on the tools you already pay for.',
					points: ['Google Workspace, Microsoft 365, CRMs, accounting tools', 'Least-privilege access per automation', 'Credentials stay in your accounts'],
				},
				foundation: {
					title: 'Foundation',
					sub: 'Security · access · documentation · support',
					headline: 'Solid ground under every workflow.',
					points: ['Encrypted credentials and access reviews', 'Documentation and handover for every build', 'Monitoring and support after launch'],
				},
			},
		},

		services: {
			title: 'What we automate.',
			lead: 'Automations for the teams that own the work. Each one starts in review mode and earns the right to act.',
			link: 'Find your first win',
			items: [
				{ team: 'Sales & CRM', outcome: 'Faster follow-up. Cleaner pipeline.', items: ['Lead capture, enrichment and routing', 'CRM hygiene and deduplication', 'Personalised follow-up drafts'] },
				{ team: 'Customer support', outcome: 'Answers in minutes, not days.', items: ['Ticket triage and tagging', 'Replies drafted from your knowledge base', 'Escalation to the right person'] },
				{ team: 'Finance & admin', outcome: 'Fewer spreadsheets. Fewer late payments.', items: ['Invoice and receipt extraction', 'Payment reminders and reconciliation', 'Month-end reporting packs'] },
				{ team: 'Operations', outcome: 'Processes that run on their own.', items: ['Order and inventory updates', 'Onboarding checklists for staff and clients', 'Scheduling and status notifications'] },
				{ team: 'Internal knowledge', outcome: 'Every answer, one question away.', items: ['AI assistants trained on your documents', 'Meeting notes turned into tasks', 'Policy and process Q&A in Slack or Teams'] },
				{ team: 'Enterprise AI documentation', outcome: 'Documents that write and update themselves.', items: ['Contracts, reports and proposals drafted from your templates', 'Process and technical documentation kept up to date', 'Search and Q&A across all company documents'] },
				{ team: 'Energy management', outcome: 'Energy costs you can see and act on.', items: ['Meter and invoice data collected automatically', 'Consumption reports and anomaly alerts', 'Tariff, supplier and contract tracking'] },
				{ team: 'Legal & case management', outcome: 'More time for clients, less for admin.', items: ['Case file intake and document sorting', 'Deadline and hearing reminders', 'Drafts of routine letters and filings'] },
				{ team: 'Insurance', outcome: 'Faster quotes. Faster claims.', items: ['Policy and claim document extraction', 'Quote comparison and renewal reminders', 'Claim status updates for customers'] },
			],
		},

		process: {
			title: 'Live in weeks, not months.',
			lead: 'One workflow, one owner on your side, one number to move.',
			steps: [
				{ when: 'Week 1', title: 'Audit and rank', text: 'We map your recurring work, rank it by value and effort, and agree on one number to move.' },
				{ when: 'Weeks 2 to 3', title: 'Build in review mode', text: 'The automation drafts and proposes. Your team approves each step before anything is sent.' },
				{ when: 'Week 4', title: 'Go live', text: 'Routine cases run on their own. Edge cases reach the right person with full context.' },
				{ when: 'Month 2', title: 'Measure', text: 'We report hours saved against the baseline. More autonomy is granted case by case.' },
				{ when: 'Month 3+', title: 'Expand', text: 'The next workflow goes live on the same foundation, faster and cheaper.' },
			],
		},

		why: {
			title: 'Why Center Automation.',
			items: [
				{ title: 'Trust earned step by step', text: 'Every automation starts in review mode and only acts on its own once your team is confident in it.' },
				{ title: 'Built on your stack', text: 'We connect the tools you already pay for. No rip-and-replace and no new logins for your team.' },
				{ title: 'Measured in hours', text: 'We agree on a baseline up front and report time and cost saved in plain numbers.' },
				{ title: 'Secure by default', text: 'Least-privilege access, a log of every action, and AI providers that don’t train on your data.' },
				{ title: 'You own what we build', text: 'Documentation, credentials and workflows stay with you. No lock-in.' },
				{ title: 'One partner, end to end', text: 'Audit, build, launch and support from the same small team that knows your business.' },
			],
		},

		stack: {
			title: 'Works with what you run.',
			lead: 'Your apps, your accounts, your data. We fit the tools you have today.',
			groups: [
				{ title: 'Business apps', main: ['Google Workspace', 'Microsoft 365'], rest: ['HubSpot', 'Salesforce', 'Pipedrive', 'Notion', 'Airtable', 'Shopify', 'Stripe', 'QuickBooks', 'Xero', 'Zendesk', 'Slack'] },
				{ title: 'AI models', main: ['Claude', 'OpenAI'], rest: ['Gemini', 'Mistral', 'Open-source models'] },
				{ title: 'Automation platforms', main: ['n8n', 'Make'], rest: ['Zapier', 'Power Automate', 'Custom code', 'Any REST API'] },
			],
		},

		faq: {
			title: 'Good questions.',
			leadBefore: 'Anything else? ',
			leadLink: 'Send us a message',
			leadAfter: ' and a person will answer.',
			items: [
				{ q: 'What kind of work can you automate?', a: 'Anything repetitive, rule-based or text-heavy: moving data between tools, sorting emails and tickets, drafting replies, extracting data from documents, building reports. If your team does it every week the same way, it is a good candidate.' },
				{ q: 'Do we need technical staff?', a: 'No. We handle the build, hosting and maintenance. Your team only needs to show us how the work is done today and review the results.' },
				{ q: 'What happens on the demo call?', a: 'A 30-minute call where we walk through your workflows and show how an automation would handle one of them. Afterwards you get a short written list of the automations we would build first, with estimated time saved for each.' },
				{ q: 'Is our data safe?', a: 'We use least-privilege access, keep a log of every action, and use AI providers that do not train on your data. Sensitive steps always stay with a human approver.' },
				{ q: 'What does it cost?', a: 'Projects are scoped and priced per workflow after the demo call, so you know the cost and the expected savings before we start. Ongoing support is a simple monthly fee.' },
			],
		},
	},

	demo: {
		title: 'Get a demo.',
		lead: 'Tell us which work you want off your plate. A real person reads every request and replies within two business days.',
		promises: [
			'A 30-minute call with an automation specialist',
			'Your recurring tasks ranked by hours saved',
			'A clear plan, or a straight answer if we’re not the right fit',
		],
		preferEmail: 'Prefer email?',
		pickTime: 'Or pick a time directly',
		fields: {
			name: 'Full name',
			email: 'Work email',
			company: 'Company',
			jobTitle: 'Job title',
			country: 'Country',
			countryPlaceholder: 'Search countries',
			helpWith: 'What can we help with?',
			or: 'Or',
			size: 'Company size',
			workspace: 'Main workspace',
			select: 'Select',
			phone: 'Phone',
			message: 'Message',
			messagePlaceholder: 'Which task costs your team the most time today?',
			optional: '(optional)',
			newsletter: 'Send me Center Automation insights and news by email. I can unsubscribe any time.',
		},
		topics: ['Sales & CRM', 'Customer support', 'Finance & admin', 'Operations', 'Internal knowledge', 'Enterprise AI documentation', 'Energy management', 'Legal & case management', 'Insurance', 'Workflow audit'],
		otherTopics: ['Partnership', 'Careers', 'Something else'],
		sizes: ['1–10 people', '11–50 people', '51–200 people', '201–1,000 people', 'More than 1,000'],
		workspaces: ['Google Workspace', 'Microsoft 365', 'Both', 'Something else', 'Not sure'],
		send: 'Send message',
		consent: 'By submitting, you agree that Center Automation processes your details to respond to your request.',
		formNotWorking: 'Form not working? Email us at',
		successTitle: 'Thank you. Your request is in.',
		successText: 'We’ll reply within two business days.',
		// Strings used by the form's browser script. {email}, {name} and {company} are filled in.
		script: {
			required: 'Please fill in your name, a valid work email and your company.',
			failed: 'Your message couldn’t be sent. Please try again, or email us at {email}.',
			sending: 'Sending…',
			mailTitle: 'Almost done: check your email app.',
			mailText: 'A message to {email} has been prepared with your details. Press send there and we’ll reply within two business days.',
			subject: 'Demo request from {name} ({company})',
			labels: {
				name: 'Name',
				email: 'Email',
				company: 'Company',
				job_title: 'Job title',
				country: 'Country',
				topics: 'Help with',
				company_size: 'Company size',
				workspace: 'Workspace',
				phone: 'Phone',
				newsletter: 'Newsletter',
			},
		},
	},

	notFound: {
		title: 'Page not found',
		heading: 'This page took the day off.',
		text: 'The page you’re looking for doesn’t exist or has moved.',
		back: 'Back to home',
	},
};

export type Dict = typeof en;
export default en;
