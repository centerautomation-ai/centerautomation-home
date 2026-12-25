import type { Dict } from './en';

// Deutsche Texte. Die Struktur muss en.ts entsprechen.
const de: Dict = {
	meta: {
		description:
			'Center Automation entwickelt KI-Automationen, die Ihrem Team wiederkehrende Arbeit abnehmen. Fordern Sie eine Demo an und sehen Sie Ihren ersten Workflow in wenigen Wochen live.',
		ogImageAlt: 'Center-Automation-Logo auf dunkelblauem Hintergrund',
	},

	layout: {
		skipToContent: 'Zum Inhalt springen',
		menu: 'Menü',
		language: 'Sprache',
		cta: 'Demo anfragen',
		nav: {
			services: 'Leistungen',
			platform: 'So bauen wir',
			process: 'Ablauf',
			why: 'Warum wir',
			faq: 'FAQ',
		},
		footer: {
			tagline: 'KI-Automation für Teams, die sich lieber auf die wichtige Arbeit konzentrieren.',
			services: 'Leistungen',
			company: 'Unternehmen',
			contact: 'Kontakt',
			rights: 'Alle Rechte vorbehalten.',
		},
	},

	home: {
		hero: {
			title: 'Routinearbeit, automatisiert.',
			lead: 'KI-Automationen, die Ihrem Team wiederkehrende Arbeit abnehmen. Direkt in den Tools, die Sie bereits nutzen. Ihr Team gibt jeden Schritt frei, bis sich die Automation bewährt hat.',
			secondary: 'So bauen wir',
			card: {
				caption: 'Eine Automation bei der Arbeit · Vertrieb',
				title: 'Neuer eingehender Lead',
				tag: 'CRM',
				sub: 'Webformular · Beispiellauf',
				run: [
					{ label: 'Firma recherchiert', detail: 'Größe, Branche, Passung' },
					{ label: 'Bewertet, zugewiesen', detail: 'Hohe Passung → Vertrieb' },
					{ label: 'CRM aktualisiert', detail: 'Kontakt + Deal' },
					{ label: 'Antwort freigegeben', detail: 'Vertrieb' },
					{ label: 'Gesendet, protokolliert', detail: 'Erledigt' },
				],
			},
		},

		audiences: {
			title: 'Für Teams wie Ihres.',
			items: [
				'Agenturen und Beratungen',
				'E-Commerce-Marken',
				'Steuer- und Buchhaltungskanzleien',
				'Immobilienteams',
				'Kliniken und Praxen',
				'B2B-Dienstleister',
				'SaaS-Start-ups',
				'Logistik und Distribution',
				'Personalvermittlungen',
				'Hausverwaltungen',
			],
			faqLink: 'Unsicher, ob es passt? Lesen Sie die FAQ',
		},

		problem: {
			titleTop: 'Mehr Tools. Mehr Tabs.',
			titleBottom: 'Weniger Zeit.',
			lead: 'Mehr Kunden, mehr Tools, mehr Stunden für Copy-and-paste. Dafür wurde Ihr Team nicht eingestellt. Wir ändern das.',
			items: [
				{ pain: 'Ihre Tools sprechen nicht miteinander.', answer: 'Wir verbinden sie, damit Daten von selbst fließen und niemand etwas abtippen muss.' },
				{ pain: 'Sie wissen, dass KI helfen könnte, aber nicht, wo Sie anfangen sollen.', answer: 'Wir ordnen Ihre wiederkehrenden Aufgaben nach eingesparten Stunden und Umsetzungsaufwand. Dann bauen wir die oberste.' },
				{ pain: 'Frühere Pilotprojekte sind nie im Alltag angekommen.', answer: 'Wir liefern jeweils eine funktionierende Automation und messen sie an einem Ausgangswert.' },
			],
		},

		platform: {
			title: 'Ein Fundament für jede Automation.',
			lead: 'Trigger, KI, Freigaben und Protokolle, jedes Mal nach demselben Prinzip gebaut. Klicken Sie auf einen Baustein, um zu sehen, was er tut.',
			talk: 'Sprechen Sie mit uns',
			workflow: 'Center-Workflow',
			workflowSub: 'gebaut, getestet, dokumentiert',
			explore: 'Klicken Sie auf einen anderen Baustein.',
			layers: {
				triggers: {
					title: 'Trigger',
					sub: 'Formular, E-Mail, Zeitplan, Webhook',
					headline: 'Die Arbeit beginnt, sobald sie eintrifft.',
					points: ['Eine neue E-Mail, ein Formular, eine Bestellung oder ein Ticket startet den Ablauf', 'Geplante Jobs für tägliche Aufgaben und den Monatsabschluss', 'Webhooks aus jeder App mit API'],
				},
				ai: {
					title: 'KI-Schritte',
					sub: 'Lesen, klassifizieren, extrahieren, entwerfen',
					headline: 'Die wiederkehrende Denkarbeit, in Sekunden erledigt.',
					points: ['Liest Dokumente und zieht die benötigten Felder heraus', 'Sortiert und priorisiert Anfragen nach Ihren eigenen Regeln', 'Entwirft Antworten und Zusammenfassungen in Ihrem Ton'],
				},
				approvals: {
					title: 'Freigaben',
					sub: 'Ihr Team gibt frei',
					headline: 'Sie legen die Regeln fest. Jede Automation hält sich daran.',
					points: ['Freigeben oder bearbeiten in Slack, Teams oder per E-Mail', 'Sensible Schritte brauchen immer einen Menschen', 'Automationen erhalten mehr Selbstständigkeit, wenn sie sich bewähren'],
				},
				actions: {
					title: 'Aktionen',
					sub: 'Aktualisieren, senden, ablegen, benachrichtigen',
					headline: 'Änderungen landen dort, wo Ihr Team ohnehin arbeitet.',
					points: ['Aktualisiert CRM, Buchhaltungstool oder Tabelle', 'Versendet E-Mails und Nachrichten aus Ihren eigenen Konten', 'Legt Aufgaben an und informiert die richtige Person'],
				},
				logs: {
					title: 'Protokolle und Warnungen',
					sub: 'Jeder Lauf wird erfasst',
					headline: 'Nichts passiert im Verborgenen.',
					points: ['Vollständige Historie: was lief, wann und warum', 'Warnungen, wenn etwas fehlschlägt oder ungewöhnlich aussieht', 'Monatlicher Bericht über eingesparte Stunden und Kosten'],
				},
				connections: {
					title: 'Verbindungen',
					sub: 'Ihre Apps und Daten',
					headline: 'Gebaut auf den Tools, für die Sie schon bezahlen.',
					points: ['Google Workspace, Microsoft 365, CRM- und Buchhaltungssysteme', 'Minimale Zugriffsrechte pro Automation', 'Zugangsdaten bleiben in Ihren Konten'],
				},
				foundation: {
					title: 'Fundament',
					sub: 'Sicherheit · Zugriff · Dokumentation · Support',
					headline: 'Solider Boden unter jedem Workflow.',
					points: ['Verschlüsselte Zugangsdaten und Zugriffsprüfungen', 'Dokumentation und Übergabe für jede Umsetzung', 'Monitoring und Support nach dem Start'],
				},
			},
		},

		services: {
			title: 'Was wir automatisieren.',
			lead: 'Automationen für die Teams, die die Arbeit verantworten. Jede startet im Prüfmodus und verdient sich das Recht, selbst zu handeln.',
			link: 'Finden Sie Ihren ersten Hebel',
			items: [
				{ team: 'Vertrieb & CRM', outcome: 'Schnelleres Follow-up. Saubere Pipeline.', items: ['Lead-Erfassung, -Anreicherung und -Zuweisung', 'CRM-Pflege und Dublettenbereinigung', 'Personalisierte Follow-up-Entwürfe'] },
				{ team: 'Kundenservice', outcome: 'Antworten in Minuten statt Tagen.', items: ['Ticket-Triage und Verschlagwortung', 'Antwortentwürfe aus Ihrer Wissensdatenbank', 'Eskalation an die richtige Person'] },
				{ team: 'Finanzen & Verwaltung', outcome: 'Weniger Tabellen. Weniger verspätete Zahlungen.', items: ['Daten aus Rechnungen und Belegen auslesen', 'Zahlungserinnerungen und Abgleich', 'Berichtspakete zum Monatsabschluss'] },
				{ team: 'Operations', outcome: 'Prozesse, die von selbst laufen.', items: ['Bestell- und Lagerbestandsupdates', 'Onboarding-Checklisten für Mitarbeitende und Kunden', 'Terminplanung und Statusbenachrichtigungen'] },
				{ team: 'Internes Wissen', outcome: 'Jede Antwort nur eine Frage entfernt.', items: ['KI-Assistenten, trainiert auf Ihren Dokumenten', 'Aus Meeting-Notizen werden Aufgaben', 'Fragen zu Richtlinien und Prozessen direkt in Slack oder Teams'] },
				{ team: 'Enterprise-KI-Dokumentation', outcome: 'Dokumente, die sich selbst schreiben und aktualisieren.', items: ['Verträge, Berichte und Angebote als Entwurf aus Ihren Vorlagen', 'Prozess- und technische Dokumentation, immer aktuell', 'Suche und Fragen über alle Unternehmensdokumente'] },
				{ team: 'Energiemanagement', outcome: 'Energiekosten, die Sie sehen und steuern können.', items: ['Zähler- und Rechnungsdaten automatisch erfassen', 'Verbrauchsberichte und Warnungen bei Auffälligkeiten', 'Tarife, Lieferanten und Verträge im Blick'] },
				{ team: 'Kanzlei- und Aktenmanagement', outcome: 'Mehr Zeit für Mandanten, weniger für Verwaltung.', items: ['Aktenanlage und Sortierung von Dokumenten', 'Erinnerungen an Fristen und Termine', 'Entwürfe für Standardschreiben und Schriftsätze'] },
				{ team: 'Versicherungen', outcome: 'Schnellere Angebote. Schnellere Schadenbearbeitung.', items: ['Daten aus Policen und Schadenunterlagen auslesen', 'Angebotsvergleich und Erinnerungen zur Verlängerung', 'Statusupdates zu Schadenfällen für Kunden'] },
			],
		},

		process: {
			title: 'In Wochen live, nicht in Monaten.',
			lead: 'Ein Workflow, eine verantwortliche Person bei Ihnen, eine Kennzahl, die sich bewegen soll.',
			steps: [
				{ when: 'Woche 1', title: 'Analyse und Priorisierung', text: 'Wir erfassen Ihre wiederkehrende Arbeit, ordnen sie nach Nutzen und Aufwand und einigen uns auf eine Kennzahl.' },
				{ when: 'Woche 2 bis 3', title: 'Aufbau im Prüfmodus', text: 'Die Automation entwirft und schlägt vor. Ihr Team gibt jeden Schritt frei, bevor etwas versendet wird.' },
				{ when: 'Woche 4', title: 'Go-live', text: 'Routinefälle laufen von selbst. Sonderfälle erreichen die richtige Person mit vollem Kontext.' },
				{ when: 'Monat 2', title: 'Messen', text: 'Wir berichten eingesparte Stunden im Vergleich zum Ausgangswert. Mehr Selbstständigkeit gibt es Fall für Fall.' },
				{ when: 'Ab Monat 3', title: 'Ausbauen', text: 'Der nächste Workflow geht auf demselben Fundament live, schneller und günstiger.' },
			],
		},

		why: {
			title: 'Warum Center Automation.',
			items: [
				{ title: 'Vertrauen, Schritt für Schritt verdient', text: 'Jede Automation startet im Prüfmodus und handelt erst selbstständig, wenn Ihr Team ihr vertraut.' },
				{ title: 'Auf Ihrem bestehenden Stack', text: 'Wir verbinden die Tools, für die Sie schon bezahlen. Kein Austausch, keine neuen Logins für Ihr Team.' },
				{ title: 'Gemessen in Stunden', text: 'Wir legen vorab einen Ausgangswert fest und berichten eingesparte Zeit und Kosten in klaren Zahlen.' },
				{ title: 'Sicher von Anfang an', text: 'Minimale Zugriffsrechte, ein Protokoll jeder Aktion und KI-Anbieter, die nicht mit Ihren Daten trainieren.' },
				{ title: 'Was wir bauen, gehört Ihnen', text: 'Dokumentation, Zugangsdaten und Workflows bleiben bei Ihnen. Kein Lock-in.' },
				{ title: 'Ein Partner von Anfang bis Ende', text: 'Analyse, Umsetzung, Start und Support vom selben kleinen Team, das Ihr Geschäft kennt.' },
			],
		},

		stack: {
			title: 'Passt zu dem, was Sie nutzen.',
			lead: 'Ihre Apps, Ihre Konten, Ihre Daten. Wir fügen uns in Ihre bestehenden Tools ein.',
			groups: [
				{ title: 'Business-Apps', main: ['Google Workspace', 'Microsoft 365'], rest: ['HubSpot', 'Salesforce', 'Pipedrive', 'Notion', 'Airtable', 'Shopify', 'Stripe', 'QuickBooks', 'Xero', 'Zendesk', 'Slack'] },
				{ title: 'KI-Modelle', main: ['Claude', 'OpenAI'], rest: ['Gemini', 'Mistral', 'Open-Source-Modelle'] },
				{ title: 'Automationsplattformen', main: ['n8n', 'Make'], rest: ['Zapier', 'Power Automate', 'Eigener Code', 'Jede REST-API'] },
			],
		},

		faq: {
			title: 'Gute Fragen.',
			leadBefore: 'Noch etwas offen? ',
			leadLink: 'Schreiben Sie uns',
			leadAfter: ', ein Mensch antwortet Ihnen.',
			items: [
				{ q: 'Welche Arbeit können Sie automatisieren?', a: 'Alles, was sich wiederholt, regelbasiert ist oder viel Text umfasst: Daten zwischen Tools übertragen, E-Mails und Tickets sortieren, Antworten entwerfen, Daten aus Dokumenten auslesen, Berichte erstellen. Wenn Ihr Team etwas jede Woche auf dieselbe Weise erledigt, ist es ein guter Kandidat.' },
				{ q: 'Brauchen wir technisches Personal?', a: 'Nein. Wir übernehmen Umsetzung, Hosting und Wartung. Ihr Team zeigt uns nur, wie die Arbeit heute erledigt wird, und prüft die Ergebnisse.' },
				{ q: 'Was passiert im Demo-Gespräch?', a: 'In einem 30-minütigen Gespräch gehen wir Ihre Abläufe durch und zeigen, wie eine Automation einen davon übernehmen würde. Danach erhalten Sie eine kurze schriftliche Liste der Automationen, die wir zuerst bauen würden, jeweils mit geschätzter Zeitersparnis.' },
				{ q: 'Sind unsere Daten sicher?', a: 'Wir arbeiten mit minimalen Zugriffsrechten, protokollieren jede Aktion und nutzen KI-Anbieter, die nicht mit Ihren Daten trainieren. Sensible Schritte bleiben immer bei einer Person, die freigibt.' },
				{ q: 'Was kostet das?', a: 'Projekte werden nach dem Demo-Gespräch pro Workflow geplant und bepreist. So kennen Sie Kosten und erwartete Einsparungen, bevor wir starten. Laufender Support kostet eine einfache monatliche Gebühr.' },
			],
		},
	},

	demo: {
		title: 'Demo anfragen.',
		lead: 'Erzählen Sie uns, welche Arbeit Sie loswerden möchten. Jede Anfrage liest ein echter Mensch, und wir antworten innerhalb von zwei Werktagen.',
		promises: [
			'Ein 30-minütiges Gespräch mit einem Automationsexperten',
			'Ihre wiederkehrenden Aufgaben, sortiert nach eingesparten Stunden',
			'Ein klarer Plan oder eine ehrliche Antwort, falls wir nicht passen',
		],
		preferEmail: 'Lieber per E-Mail?',
		pickTime: 'Oder direkt einen Termin wählen',
		fields: {
			name: 'Vollständiger Name',
			email: 'Geschäftliche E-Mail',
			company: 'Unternehmen',
			jobTitle: 'Position',
			country: 'Land',
			countryPlaceholder: 'Land suchen',
			helpWith: 'Wobei können wir helfen?',
			or: 'Oder',
			size: 'Unternehmensgröße',
			workspace: 'Haupt-Arbeitsumgebung',
			select: 'Auswählen',
			phone: 'Telefon',
			message: 'Nachricht',
			messagePlaceholder: 'Welche Aufgabe kostet Ihr Team heute die meiste Zeit?',
			optional: '(optional)',
			newsletter: 'Senden Sie mir Einblicke und Neuigkeiten von Center Automation per E-Mail. Ich kann mich jederzeit abmelden.',
		},
		topics: ['Vertrieb & CRM', 'Kundenservice', 'Finanzen & Verwaltung', 'Operations', 'Internes Wissen', 'Enterprise-KI-Dokumentation', 'Energiemanagement', 'Kanzlei- und Aktenmanagement', 'Versicherungen', 'Workflow-Analyse'],
		otherTopics: ['Partnerschaft', 'Karriere', 'Etwas anderes'],
		sizes: ['1–10 Personen', '11–50 Personen', '51–200 Personen', '201–1.000 Personen', 'Mehr als 1.000'],
		workspaces: ['Google Workspace', 'Microsoft 365', 'Beides', 'Etwas anderes', 'Nicht sicher'],
		send: 'Nachricht senden',
		consent: 'Mit dem Absenden stimmen Sie zu, dass Center Automation Ihre Angaben verarbeitet, um Ihre Anfrage zu beantworten.',
		formNotWorking: 'Formular funktioniert nicht? Schreiben Sie uns an',
		successTitle: 'Vielen Dank. Ihre Anfrage ist eingegangen.',
		successText: 'Wir antworten innerhalb von zwei Werktagen.',
		script: {
			required: 'Bitte geben Sie Ihren Namen, eine gültige geschäftliche E-Mail-Adresse und Ihr Unternehmen an.',
			failed: 'Ihre Nachricht konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie an {email}.',
			sending: 'Wird gesendet…',
			mailTitle: 'Fast geschafft: Prüfen Sie Ihr E-Mail-Programm.',
			mailText: 'Eine Nachricht an {email} mit Ihren Angaben wurde vorbereitet. Klicken Sie dort auf „Senden“, und wir antworten innerhalb von zwei Werktagen.',
			subject: 'Demo-Anfrage von {name} ({company})',
			labels: {
				name: 'Name',
				email: 'E-Mail',
				company: 'Unternehmen',
				job_title: 'Position',
				country: 'Land',
				topics: 'Themen',
				company_size: 'Unternehmensgröße',
				workspace: 'Arbeitsumgebung',
				phone: 'Telefon',
				newsletter: 'Newsletter',
			},
		},
	},

	notFound: {
		title: 'Seite nicht gefunden',
		heading: 'Diese Seite hat heute frei.',
		text: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
		back: 'Zur Startseite',
	},
};

export default de;
