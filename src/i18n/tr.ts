import type { Dict } from './en';

// Türkçe metinler. Yapı en.ts ile aynı olmalıdır.
const tr: Dict = {
	meta: {
		description:
			'Center Automation, ekibinizin üzerindeki tekrarlayan işleri üstlenen yapay zekâ otomasyonları kurar. Demo talep edin, ilk iş akışınızı birkaç hafta içinde yayında görün.',
		ogImageAlt: 'Koyu lacivert zemin üzerinde Center Automation logosu',
	},

	layout: {
		skipToContent: 'İçeriğe geç',
		menu: 'Menü',
		language: 'Dil',
		cta: 'Demo talep edin',
		nav: {
			services: 'Hizmetler',
			platform: 'Nasıl kuruyoruz',
			process: 'Süreç',
			why: 'Neden biz',
			faq: 'SSS',
		},
		footer: {
			tagline: 'Önemli işlere odaklanmak isteyen ekipler için yapay zekâ otomasyonu.',
			services: 'Hizmetler',
			company: 'Şirket',
			contact: 'İletişim',
			rights: 'Tüm hakları saklıdır.',
		},
	},

	home: {
		hero: {
			title: 'Rutin işler, otomatik.',
			lead: 'Ekibinizin üzerindeki tekrarlayan işleri üstlenen yapay zekâ otomasyonları. Zaten kullandığınız araçların içinde kurulur; kendini kanıtlayana kadar her adımı ekibiniz onaylar.',
			secondary: 'Nasıl kurduğumuzu görün',
			card: {
				caption: 'Çalışan bir otomasyon · Satış',
				title: 'Yeni potansiyel müşteri',
				tag: 'CRM',
				sub: 'Web formu · Örnek çalışma',
				run: [
					{ label: 'Firma araştırıldı', detail: 'Büyüklük, sektör, uyum' },
					{ label: 'Puanlandı, yönlendirildi', detail: 'Yüksek uyum → Satış' },
					{ label: 'CRM güncellendi', detail: 'Kişi + fırsat' },
					{ label: 'Yanıt onaylandı', detail: 'Satış temsilcisi' },
					{ label: 'Gönderildi, kaydedildi', detail: 'Tamamlandı' },
				],
			},
		},

		audiences: {
			title: 'Sizin gibi ekipler için.',
			items: [
				'Ajanslar ve danışmanlık firmaları',
				'E-ticaret markaları',
				'Muhasebe ve mali müşavirlik büroları',
				'Gayrimenkul ekipleri',
				'Klinikler ve muayenehaneler',
				'B2B hizmet şirketleri',
				'SaaS girişimleri',
				'Lojistik ve dağıtım',
				'İşe alım firmaları',
				'Mülk yönetim şirketleri',
			],
			faqLink: 'Size uygun mu emin değil misiniz? SSS’yi okuyun',
		},

		problem: {
			titleTop: 'Daha çok araç. Daha çok sekme.',
			titleBottom: 'Daha az zaman.',
			lead: 'Daha çok müşteri, daha çok araç, kopyala-yapıştıra giden saatler. Ekibiniz bunun için işe alınmadı. Bunu biz çözüyoruz.',
			items: [
				{ pain: 'Araçlarınız birbiriyle konuşmuyor.', answer: 'Onları birbirine bağlıyoruz; veriler kendiliğinden akar, kimse aynı bilgiyi yeniden yazmaz.' },
				{ pain: 'Yapay zekânın işe yarayacağını biliyorsunuz ama nereden başlayacağınızı bilmiyorsunuz.', answer: 'Tekrarlayan işlerinizi kazandıracağı saate ve kurulum kolaylığına göre sıralıyoruz. Sonra en üsttekini kuruyoruz.' },
				{ pain: 'Önceki pilot projeler günlük işe hiç dönüşmedi.', answer: 'Her seferinde çalışan tek bir otomasyon teslim ediyor ve sonucu başlangıç ölçümüyle karşılaştırıyoruz.' },
			],
		},

		platform: {
			title: 'Her otomasyon için tek bir temel.',
			lead: 'Tetikleyiciler, yapay zekâ, onaylar ve kayıtlar; her seferinde aynı şekilde kurulur. Ne işe yaradığını görmek için herhangi bir parçaya tıklayın.',
			talk: 'Bizimle konuşun',
			workflow: 'Center iş akışı',
			workflowSub: 'kuruldu, test edildi, belgelendi',
			explore: 'Keşfetmek için başka bir parçaya tıklayın.',
			layers: {
				triggers: {
					title: 'Tetikleyiciler',
					sub: 'Form, e-posta, zamanlama, webhook',
					headline: 'İş, geldiği anda başlar.',
					points: ['Yeni bir e-posta, form, sipariş veya destek talebi süreci başlatır', 'Günlük ve ay sonu işleri için zamanlanmış görevler', 'API’si olan her uygulamadan webhook’lar'],
				},
				ai: {
					title: 'Yapay zekâ adımları',
					sub: 'Okuma, sınıflandırma, ayıklama, taslak',
					headline: 'Tekrarlayan düşünme işi, saniyeler içinde.',
					points: ['Belgeleri okur ve ihtiyacınız olan alanları çıkarır', 'Talepleri kendi kurallarınıza göre sıralar ve önceliklendirir', 'Yanıtları ve özetleri sizin üslubunuzla taslak hâline getirir'],
				},
				approvals: {
					title: 'Onaylar',
					sub: 'Ekibiniz onaylar',
					headline: 'Kuralları siz koyarsınız. Her otomasyon onlara uyar.',
					points: ['Slack, Teams veya e-postadan onaylayın ya da düzenleyin', 'Hassas adımlar her zaman bir insanın onayını gerektirir', 'Otomasyonlar güvenilirliklerini kanıtladıkça daha fazla özerklik kazanır'],
				},
				actions: {
					title: 'Aksiyonlar',
					sub: 'Güncelleme, gönderme, dosyalama, bildirim',
					headline: 'Değişiklikler, ekibinizin zaten çalıştığı yere düşer.',
					points: ['CRM’i, muhasebe aracını veya tabloyu günceller', 'E-posta ve mesajları kendi hesaplarınızdan gönderir', 'Görev oluşturur ve doğru kişiyi bilgilendirir'],
				},
				logs: {
					title: 'Kayıtlar ve uyarılar',
					sub: 'Her çalışma kaydedilir',
					headline: 'Hiçbir şey gözden uzakta gerçekleşmez.',
					points: ['Neyin, ne zaman ve neden çalıştığının eksiksiz geçmişi', 'Bir şey başarısız olduğunda ya da olağan dışı göründüğünde uyarı', 'Kazanılan saat ve maliyetin aylık raporu'],
				},
				connections: {
					title: 'Bağlantılar',
					sub: 'Uygulamalarınız ve verileriniz',
					headline: 'Zaten ödediğiniz araçların üzerine kurulur.',
					points: ['Google Workspace, Microsoft 365, CRM’ler, muhasebe araçları', 'Her otomasyon için en az yetki ilkesiyle erişim', 'Kimlik bilgileri sizin hesaplarınızda kalır'],
				},
				foundation: {
					title: 'Temel',
					sub: 'Güvenlik · erişim · dokümantasyon · destek',
					headline: 'Her iş akışının altında sağlam bir zemin.',
					points: ['Şifrelenmiş kimlik bilgileri ve erişim denetimleri', 'Her kurulum için dokümantasyon ve devir teslim', 'Yayına alındıktan sonra izleme ve destek'],
				},
			},
		},

		services: {
			title: 'Neleri otomatikleştiriyoruz.',
			lead: 'İşin sahibi olan ekipler için otomasyonlar. Her biri inceleme modunda başlar ve kendi başına çalışma hakkını kazanır.',
			link: 'İlk kazanımınızı bulun',
			items: [
				{ team: 'Satış ve CRM', outcome: 'Daha hızlı takip. Daha temiz satış hattı.', items: ['Potansiyel müşteri toplama, zenginleştirme ve yönlendirme', 'CRM temizliği ve mükerrer kayıt ayıklama', 'Kişiselleştirilmiş takip e-postası taslakları'] },
				{ team: 'Müşteri desteği', outcome: 'Günler değil, dakikalar içinde yanıt.', items: ['Destek taleplerini sınıflandırma ve etiketleme', 'Bilgi tabanınızdan hazırlanan yanıt taslakları', 'Doğru kişiye yönlendirme'] },
				{ team: 'Finans ve idari işler', outcome: 'Daha az tablo. Daha az geciken ödeme.', items: ['Fatura ve fişlerden veri ayıklama', 'Ödeme hatırlatmaları ve mutabakat', 'Ay sonu raporlama paketleri'] },
				{ team: 'Operasyon', outcome: 'Kendi kendine işleyen süreçler.', items: ['Sipariş ve stok güncellemeleri', 'Çalışan ve müşteri işe alışım kontrol listeleri', 'Planlama ve durum bildirimleri'] },
				{ team: 'Kurum içi bilgi', outcome: 'Her cevap bir soru uzağınızda.', items: ['Belgelerinizle eğitilmiş yapay zekâ asistanları', 'Toplantı notlarından çıkan görevler', 'Slack veya Teams’te politika ve süreç soru-cevap'] },
				{ team: 'Kurumsal yapay zekâ dokümantasyonu', outcome: 'Kendini yazan ve güncelleyen belgeler.', items: ['Şablonlarınızdan sözleşme, rapor ve teklif taslakları', 'Her zaman güncel süreç ve teknik dokümantasyon', 'Tüm şirket belgelerinde arama ve soru-cevap'] },
				{ team: 'Enerji yönetimi', outcome: 'Görebildiğiniz ve yönetebildiğiniz enerji maliyetleri.', items: ['Sayaç ve fatura verilerinin otomatik toplanması', 'Tüketim raporları ve anormallik uyarıları', 'Tarife, tedarikçi ve sözleşme takibi'] },
				{ team: 'Hukuk ve dava bürosu yönetimi', outcome: 'Müvekkillere daha çok, evraka daha az zaman.', items: ['Dava dosyası kabulü ve belge sınıflandırma', 'Süre ve duruşma hatırlatmaları', 'Rutin yazı ve dilekçe taslakları'] },
				{ team: 'Sigorta', outcome: 'Daha hızlı teklif. Daha hızlı hasar süreci.', items: ['Poliçe ve hasar belgelerinden veri ayıklama', 'Teklif karşılaştırma ve yenileme hatırlatmaları', 'Müşterilere hasar dosyası durum bildirimleri'] },
			],
		},

		process: {
			title: 'Aylar değil, haftalar içinde yayında.',
			lead: 'Tek iş akışı, sizin tarafınızda tek sorumlu, iyileştirilecek tek bir metrik.',
			steps: [
				{ when: '1. hafta', title: 'Analiz ve önceliklendirme', text: 'Tekrarlayan işlerinizi haritalıyor, değere ve efora göre sıralıyor ve iyileştirilecek tek bir metrikte anlaşıyoruz.' },
				{ when: '2–3. hafta', title: 'İnceleme modunda kurulum', text: 'Otomasyon taslak hazırlar ve önerir. Bir şey gönderilmeden önce her adımı ekibiniz onaylar.' },
				{ when: '4. hafta', title: 'Yayına alma', text: 'Rutin durumlar kendi kendine işler. İstisnalar tüm bağlamıyla doğru kişiye ulaşır.' },
				{ when: '2. ay', title: 'Ölçüm', text: 'Kazanılan saatleri başlangıç ölçümüne göre raporluyoruz. Daha fazla özerklik duruma göre verilir.' },
				{ when: '3. ay ve sonrası', title: 'Genişletme', text: 'Sonraki iş akışı aynı temel üzerinde, daha hızlı ve daha düşük maliyetle yayına alınır.' },
			],
		},

		why: {
			title: 'Neden Center Automation.',
			items: [
				{ title: 'Güven adım adım kazanılır', text: 'Her otomasyon inceleme modunda başlar ve ancak ekibiniz ona güvendiğinde kendi başına çalışır.' },
				{ title: 'Mevcut altyapınızın üzerinde', text: 'Zaten ödediğiniz araçları birbirine bağlarız. Hiçbir şeyi değiştirmeniz ya da ekibinize yeni hesap açmanız gerekmez.' },
				{ title: 'Saatlerle ölçülür', text: 'Başta bir başlangıç ölçümü belirler, kazanılan zamanı ve maliyeti açık rakamlarla raporlarız.' },
				{ title: 'Varsayılan olarak güvenli', text: 'En az yetki ilkesiyle erişim, her işlemin kaydı ve verilerinizle model eğitmeyen yapay zekâ sağlayıcıları.' },
				{ title: 'Kurduğumuz her şey sizindir', text: 'Dokümantasyon, kimlik bilgileri ve iş akışları sizde kalır. Bağımlılık yok.' },
				{ title: 'Baştan sona tek ortak', text: 'Analiz, kurulum, yayın ve destek; işinizi tanıyan aynı küçük ekipten.' },
			],
		},

		stack: {
			title: 'Kullandığınız araçlarla çalışır.',
			lead: 'Sizin uygulamalarınız, sizin hesaplarınız, sizin verileriniz. Bugün kullandığınız araçlara uyum sağlarız.',
			groups: [
				{ title: 'İş uygulamaları', main: ['Google Workspace', 'Microsoft 365'], rest: ['HubSpot', 'Salesforce', 'Pipedrive', 'Notion', 'Airtable', 'Shopify', 'Stripe', 'QuickBooks', 'Xero', 'Zendesk', 'Slack'] },
				{ title: 'Yapay zekâ modelleri', main: ['Claude', 'OpenAI'], rest: ['Gemini', 'Mistral', 'Açık kaynak modeller'] },
				{ title: 'Otomasyon platformları', main: ['n8n', 'Make'], rest: ['Zapier', 'Power Automate', 'Özel kod', 'Her türlü REST API'] },
			],
		},

		faq: {
			title: 'Merak edilenler.',
			leadBefore: 'Başka sorunuz mu var? ',
			leadLink: 'Bize yazın',
			leadAfter: ', size bir insan yanıt versin.',
			items: [
				{ q: 'Hangi işleri otomatikleştirebilirsiniz?', a: 'Tekrarlayan, kurala dayalı ya da yoğun metin içeren her işi: araçlar arasında veri taşıma, e-posta ve destek taleplerini ayıklama, yanıt taslakları hazırlama, belgelerden veri çıkarma, rapor oluşturma. Ekibiniz bir işi her hafta aynı şekilde yapıyorsa iyi bir adaydır.' },
				{ q: 'Teknik personele ihtiyacımız var mı?', a: 'Hayır. Kurulumu, barındırmayı ve bakımı biz üstleniyoruz. Ekibinizin yalnızca işin bugün nasıl yapıldığını bize göstermesi ve sonuçları incelemesi yeterli.' },
				{ q: 'Demo görüşmesinde neler oluyor?', a: '30 dakikalık bir görüşmede iş akışlarınızın üzerinden geçiyor ve bir otomasyonun bunlardan birini nasıl yürüteceğini gösteriyoruz. Ardından, ilk kuracağımız otomasyonları ve her birinin kazandıracağı tahmini zamanı içeren kısa bir yazılı liste alıyorsunuz.' },
				{ q: 'Verilerimiz güvende mi?', a: 'En az yetki ilkesiyle erişim kullanıyor, her işlemin kaydını tutuyor ve verilerinizle model eğitmeyen yapay zekâ sağlayıcılarıyla çalışıyoruz. Hassas adımlar her zaman bir insanın onayında kalır.' },
				{ q: 'Maliyeti nedir?', a: 'Projeler demo görüşmesinden sonra iş akışı bazında kapsamlanır ve fiyatlandırılır; böylece başlamadan önce maliyeti ve beklenen tasarrufu bilirsiniz. Sürekli destek için basit bir aylık ücret uygulanır.' },
			],
		},
	},

	demo: {
		title: 'Demo talep edin.',
		lead: 'Hangi işlerden kurtulmak istediğinizi anlatın. Her talebi gerçek bir kişi okur ve iki iş günü içinde yanıt veririz.',
		promises: [
			'Bir otomasyon uzmanıyla 30 dakikalık görüşme',
			'Tekrarlayan işlerinizin kazandıracağı saate göre sıralaması',
			'Net bir plan ya da size uygun değilsek açık bir yanıt',
		],
		preferEmail: 'E-postayı mı tercih edersiniz?',
		pickTime: 'Ya da doğrudan bir zaman seçin',
		fields: {
			name: 'Ad soyad',
			email: 'İş e-postası',
			company: 'Şirket',
			jobTitle: 'Unvan',
			country: 'Ülke',
			countryPlaceholder: 'Ülke arayın',
			helpWith: 'Size nasıl yardımcı olabiliriz?',
			or: 'Ya da',
			size: 'Şirket büyüklüğü',
			workspace: 'Ana çalışma ortamı',
			select: 'Seçin',
			phone: 'Telefon',
			message: 'Mesaj',
			messagePlaceholder: 'Bugün ekibinizin en çok zamanını hangi iş alıyor?',
			optional: '(isteğe bağlı)',
			newsletter: 'Center Automation’dan içgörüler ve haberler e-postayla gelsin. İstediğim zaman abonelikten çıkabilirim.',
		},
		topics: ['Satış ve CRM', 'Müşteri desteği', 'Finans ve idari işler', 'Operasyon', 'Kurum içi bilgi', 'Kurumsal yapay zekâ dokümantasyonu', 'Enerji yönetimi', 'Hukuk ve dava bürosu yönetimi', 'Sigorta', 'İş akışı analizi'],
		otherTopics: ['İş ortaklığı', 'Kariyer', 'Başka bir konu'],
		sizes: ['1–10 kişi', '11–50 kişi', '51–200 kişi', '201–1.000 kişi', '1.000’den fazla'],
		workspaces: ['Google Workspace', 'Microsoft 365', 'İkisi de', 'Başka bir şey', 'Emin değilim'],
		send: 'Mesaj gönder',
		consent: 'Göndererek, Center Automation’ın talebinize yanıt vermek amacıyla bilgilerinizi işlemesini kabul etmiş olursunuz.',
		formNotWorking: 'Form çalışmıyor mu? Bize yazın:',
		successTitle: 'Teşekkürler. Talebiniz bize ulaştı.',
		successText: 'İki iş günü içinde yanıt vereceğiz.',
		script: {
			required: 'Lütfen adınızı, geçerli bir iş e-postası adresini ve şirketinizi girin.',
			failed: 'Mesajınız gönderilemedi. Lütfen tekrar deneyin ya da {email} adresine yazın.',
			sending: 'Gönderiliyor…',
			mailTitle: 'Neredeyse bitti: e-posta uygulamanızı kontrol edin.',
			mailText: '{email} adresine bilgilerinizi içeren bir mesaj hazırlandı. Orada “Gönder”e bastığınızda iki iş günü içinde yanıt vereceğiz.',
			subject: 'Demo talebi: {name} ({company})',
			labels: {
				name: 'Ad soyad',
				email: 'E-posta',
				company: 'Şirket',
				job_title: 'Unvan',
				country: 'Ülke',
				topics: 'Konular',
				company_size: 'Şirket büyüklüğü',
				workspace: 'Çalışma ortamı',
				phone: 'Telefon',
				newsletter: 'Bülten',
			},
		},
	},

	notFound: {
		title: 'Sayfa bulunamadı',
		heading: 'Bu sayfa bugün izinli.',
		text: 'Aradığınız sayfa mevcut değil ya da taşınmış.',
		back: 'Ana sayfaya dön',
	},
};

export default tr;
