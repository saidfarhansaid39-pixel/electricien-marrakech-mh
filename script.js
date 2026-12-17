/**
 * Electricien Marrakech MH - Language & UI script
 */
(function () {
  'use strict';

  const translations = {
    fr: {
      brand_sub: "Électricien Marrakech",
      topbar_location: "Marrakech, Maroc",
      topbar_hours: "Disponible 24h/24 - 7j/7",
      nav_home: "Accueil",
      nav_services: "Services",
      nav_about: "À propos",
      nav_why: "Pourquoi nous",
      nav_contact: "Contact",

      hero_eyebrow: "Votre électricien de confiance à Marrakech",
      hero_title_1: "Solutions électriques",
      hero_title_2: "rapides & fiables",
      hero_lead: "Installation, dépannage et maintenance électrique pour maisons, appartements, commerces et bureaux. Intervention professionnelle à Marrakech et alentours.",
      hero_call: "Appeler maintenant",
      hero_whatsapp: "WhatsApp",
      trust_1: "Travail garanti",
      trust_2: "Intervention rapide",
      trust_3: "Service professionnel",

      card_title: "Dépannage Urgent 24/7",
      card_text: "Une panne électrique ? Nous intervenons rapidement à Marrakech pour résoudre votre problème en toute sécurité.",
      card_li1: "Diagnostic précis",
      card_li2: "Prix transparent",
      card_li3: "Sécurité garantie",
      card_btn: "Demander un devis gratuit",

      services_eyebrow: "Nos services",
      services_title: "Tous les services électriques dont vous avez besoin",
      services_lead: "Nous offrons une gamme complète de services électriques pour les particuliers et les professionnels à Marrakech.",

      srv1_title: "Installation électrique",
      srv1_desc: "Installation complète pour maisons neuves, appartements, boutiques et bureaux selon les normes de sécurité.",
      srv2_title: "Dépannage & réparation",
      srv2_desc: "Diagnostic et réparation rapide des pannes, courts-circuits, coupures et problèmes électriques.",
      srv3_title: "Tableaux électriques",
      srv3_desc: "Installation, mise à niveau et réparation des tableaux électriques, disjoncteurs et fusibles.",
      srv4_title: "Éclairage intérieur & extérieur",
      srv4_desc: "Pose de lustres, spots LED, appliques, éclairage de jardin et façades pour un rendu moderne.",
      srv5_title: "Câblage & rénovation",
      srv5_desc: "Rénovation de vieux câblages, mise aux normes et remplacement des fils électriques endommagés.",
      srv6_title: "Maintenance électrique",
      srv6_desc: "Entretien préventif régulier pour garantir la sécurité et la performance de votre installation.",
      srv7_title: "Prises & interrupteurs",
      srv7_desc: "Installation et remplacement de prises, interrupteurs, variateurs et prises spécialisées.",
      srv8_title: "Chauffe-eau électrique",
      srv8_desc: "Raccordement électrique et dépannage sécurisé des chauffe-eau et ballons d'eau chaude.",
      srv9_title: "Raccordement climatisation",
      srv9_desc: "Alimentation et raccordement électrique pour climatiseurs splits et systèmes de refroidissement.",
      srv10_title: "Urgence électrique 24/7",
      srv10_desc: "Intervention d'urgence à toute heure à Marrakech pour les pannes dangereuses et coupures imprévues.",
      srv10_link: "Appeler maintenant",

      about_eyebrow: "À propos de nous",
      about_title: "Un électricien professionnel au service de Marrakech",
      about_lead: "Électricien Marrakech MH vous accompagne pour tous vos travaux d'électricité, du petit dépannage à l'installation complète. Nous mettons la qualité, la sécurité et la satisfaction du client au cœur de chaque intervention.",
      about_badge: "Votre expert<br/>à Marrakech",
      about_p1_title: "Travail soigné et sécurisé",
      about_p1_desc: "Chaque intervention est réalisée avec respect des normes de sécurité.",
      about_p2_title: "Devis clair et honnête",
      about_p2_desc: "Nous expliquons le problème et proposons un prix transparent avant les travaux.",
      about_p3_title: "Service local à Marrakech",
      about_p3_desc: "Intervention rapide dans tous les quartiers de Marrakech et les environs.",
      about_cta: "Contactez-nous",

      why_eyebrow: "Pourquoi nous choisir",
      why_title: "La qualité et la confiance avant tout",
      why1_title: "Réactivité",
      why1_desc: "Réponse rapide et intervention dans les meilleurs délais, même en urgence.",
      why2_title: "Sécurité",
      why2_desc: "Des travaux conformes aux règles de sécurité pour protéger votre famille et vos biens.",
      why3_title: "Prix justes",
      why3_desc: "Tarifs transparents et compétitifs avec devis gratuit avant intervention.",
      why4_title: "Satisfaction client",
      why4_desc: "Un service amical, propre et professionnel avec un résultat durable.",

      work_eyebrow: "Notre travail",
      work_title: "Qualité visible dans chaque détail",
      work_lead: "Des installations propres, modernes et sécurisées pour tous types de projets.",
      work_cap1: "Installation professionnelle",
      work_cap2: "Éclairage moderne",
      work_cap3: "Câblage & maintenance",

      cta_kicker: "Besoin d'un électricien à Marrakech ?",
      cta_title: "On s'occupe de tout, de A à Z.",
      cta_text: "Appelez-nous maintenant pour un devis gratuit et une intervention rapide.",
      cta_whatsapp: "Discuter sur WhatsApp",

      contact_eyebrow: "Contactez-nous",
      contact_title: "Demandez votre devis gratuit",
      contact_lead: "Décrivez votre besoin et nous vous répondrons rapidement. Pour une urgence, appelez-nous directement.",
      contact_phone_label: "Téléphone",
      contact_whatsapp_value: "Envoyer un message",
      contact_city_label: "Ville",
      contact_city_value: "Marrakech, Maroc",
      contact_hours_label: "Disponibilité",
      contact_hours_value: "24h/24 - 7j/7",

      form_name: "Nom complet",
      form_name_ph: "Votre nom",
      form_phone: "Téléphone",
      form_phone_ph: "Votre numéro",
      form_service: "Service demandé",
      form_message: "Message",
      form_message_ph: "Décrivez votre problème ou votre besoin...",
      form_submit: "Envoyer sur WhatsApp",
      form_note: "En cliquant, votre message sera préparé sur WhatsApp pour un envoi rapide.",

      opt_installation: "Installation électrique",
      opt_repair: "Dépannage / Réparation",
      opt_panel: "Tableau électrique",
      opt_lighting: "Éclairage",
      opt_wiring: "Câblage / Rénovation",
      opt_maintenance: "Maintenance",
      opt_waterheater: "Chauffe-eau",
      opt_ac: "Climatisation (raccordement)",
      opt_emergency: "Urgence 24/7",
      opt_other: "Autre",

      footer_about: "Votre partenaire de confiance pour tous les travaux électriques à Marrakech. Qualité, sécurité et rapidité.",
      footer_links: "Liens rapides",
      footer_services: "Nos services",
      footer_contact: "Contact",
      footer_copy: "Électricien Marrakech MH. Tous droits réservés.",
      footer_made: "Service électrique professionnel à Marrakech",

      wa_greeting: "Bonjour Électricien Marrakech MH,",
      wa_name: "Nom",
      wa_phone: "Téléphone",
      wa_service: "Service",
      wa_message: "Message"
    },

    ar: {
      brand_sub: "كهربائي مراكش",
      topbar_location: "مراكش، المغرب",
      topbar_hours: "متاح 24 ساعة / 7 أيام",
      nav_home: "الرئيسية",
      nav_services: "خدماتنا",
      nav_about: "من نحن",
      nav_why: "لماذا نحن",
      nav_contact: "اتصل بنا",

      hero_eyebrow: "كهربائيك الموثوق في مراكش",
      hero_title_1: "حلول كهربائية",
      hero_title_2: "سريعة وموثوقة",
      hero_lead: "تركيب وإصلاح وصيانة الكهرباء للمنازل والشقق والمحلات والمكاتب. تدخل مهني داخل مراكش والنواحي.",
      hero_call: "اتصل الآن",
      hero_whatsapp: "واتساب",
      trust_1: "عمل مضمون",
      trust_2: "تدخل سريع",
      trust_3: "خدمة احترافية",

      card_title: "إصلاح عاجل 24/7",
      card_text: "عندك عطب كهربائي؟ نتدخل بسرعة في مراكش لحل المشكل بأمان وباحترافية.",
      card_li1: "تشخيص دقيق",
      card_li2: "ثمن واضح",
      card_li3: "سلامة مضمونة",
      card_btn: "اطلب عرض ثمن مجاني",

      services_eyebrow: "خدماتنا",
      services_title: "جميع خدمات الكهرباء التي تحتاجها",
      services_lead: "نقدم مجموعة كاملة من الخدمات الكهربائية للأفراد والمهنيين في مدينة مراكش.",

      srv1_title: "التركيبات الكهربائية",
      srv1_desc: "تركيب كهربائي كامل للمنازل الجديدة والشقق والمحلات والمكاتب وفق معايير السلامة.",
      srv2_title: "الإصلاح ومعالجة الأعطال",
      srv2_desc: "تشخيص وإصلاح سريع للأعطال، الدوائر القصيرة، انقطاع التيار ومشاكل الكهرباء.",
      srv3_title: "اللوحات الكهربائية",
      srv3_desc: "تركيب وتحديث وإصلاح اللوحات الكهربائية والقواطع والفيوزات.",
      srv4_title: "إضاءة داخلية وخارجية",
      srv4_desc: "تركيب الثريات، سبوت LED، المصابيح الجدارية، وإنارة الحدائق والواجهات بشكل عصري.",
      srv5_title: "الأسلاك وتجديد الكهرباء",
      srv5_desc: "تجديد الأسلاك القديمة، مطابقة المعايير واستبدال الأسلاك التالفة بأمان.",
      srv6_title: "الصيانة الكهربائية",
      srv6_desc: "صيانة وقائية منتظمة لضمان سلامة وأداء التركيبات الكهربائية.",
      srv7_title: "المقابس والمفاتيح",
      srv7_desc: "تركيب واستبدال المقابس، المفاتيح، الديمر والمقابس الخاصة.",
      srv8_title: "السخان الكهربائي",
      srv8_desc: "توصيل كهربائي آمن وإصلاح أعطال السخانات والبالونات الكهربائية.",
      srv9_title: "توصيل كهرباء المكيفات",
      srv9_desc: "تغذية وتوصيل كهربائي لمكيفات السبليت وأنظمة التبريد.",
      srv10_title: "طوارئ كهربائية 24/7",
      srv10_desc: "تدخل عاجل في أي وقت بمراكش للأعطال الخطيرة وانقطاع الكهرباء المفاجئ.",
      srv10_link: "اتصل الآن",

      about_eyebrow: "من نحن",
      about_title: "كهربائي محترف في خدمة مدينة مراكش",
      about_lead: "كهربائي مراكش MH رفيقك في جميع أشغال الكهرباء، من الإصلاحات الصغيرة إلى التركيب الكامل. نضع الجودة والسلامة ورضا الزبون في صميم كل تدخل.",
      about_badge: "خبيرك<br/>في مراكش",
      about_p1_title: "عمل متقن وآمن",
      about_p1_desc: "كل تدخل يتم باحترام قواعد ومعايير السلامة الكهربائية.",
      about_p2_title: "عرض ثمن واضح وصريح",
      about_p2_desc: "نشرح المشكل ونقدم ثمناً واضحاً قبل بداية الأشغال.",
      about_p3_title: "خدمة محلية بمراكش",
      about_p3_desc: "تدخل سريع في جميع أحياء مراكش والنواحي.",
      about_cta: "تواصل معنا",

      why_eyebrow: "لماذا تختارنا",
      why_title: "الجودة والثقة قبل كل شيء",
      why1_title: "سرعة الاستجابة",
      why1_desc: "رد سريع وتدخل في أقرب وقت، حتى في الحالات العاجلة.",
      why2_title: "السلامة",
      why2_desc: "أشغال مطابقة لقواعد السلامة لحماية عائلتك وممتلكاتك.",
      why3_title: "أثمنة مناسبة",
      why3_desc: "أثمنة واضحة ومنافسة مع عرض ثمن مجاني قبل التدخل.",
      why4_title: "رضا الزبون",
      why4_desc: "خدمة محترمة ونظيفة واحترافية مع نتيجة تدوم طويلاً.",

      work_eyebrow: "أعمالنا",
      work_title: "جودة تظهر في كل التفاصيل",
      work_lead: "تركيبات نظيفة وعصرية وآمنة لجميع أنواع المشاريع.",
      work_cap1: "تركيب احترافي",
      work_cap2: "إضاءة عصرية",
      work_cap3: "أسلاك وصيانة",

      cta_kicker: "تحتاج كهربائي في مراكش؟",
      cta_title: "نتكلف بكل شيء من الألف إلى الياء.",
      cta_text: "اتصل بنا الآن للحصول على عرض ثمن مجاني وتدخل سريع.",
      cta_whatsapp: "راسلنا عبر واتساب",

      contact_eyebrow: "اتصل بنا",
      contact_title: "اطلب عرض الثمن المجاني",
      contact_lead: "صف لنا حاجتك وسنرد عليك بسرعة. في حالة الطوارئ، اتصل بنا مباشرة.",
      contact_phone_label: "الهاتف",
      contact_whatsapp_value: "أرسل رسالة",
      contact_city_label: "المدينة",
      contact_city_value: "مراكش، المغرب",
      contact_hours_label: "التوفر",
      contact_hours_value: "24 ساعة / 7 أيام",

      form_name: "الاسم الكامل",
      form_name_ph: "اسمك",
      form_phone: "الهاتف",
      form_phone_ph: "رقم هاتفك",
      form_service: "الخدمة المطلوبة",
      form_message: "الرسالة",
      form_message_ph: "صف المشكل أو الخدمة التي تحتاجها...",
      form_submit: "إرسال عبر واتساب",
      form_note: "عند الضغط، سيتم تجهيز رسالتك على واتساب لإرسالها بسرعة.",

      opt_installation: "تركيب كهربائي",
      opt_repair: "إصلاح / أعطال",
      opt_panel: "لوحة كهربائية",
      opt_lighting: "إضاءة",
      opt_wiring: "أسلاك / تجديد",
      opt_maintenance: "صيانة",
      opt_waterheater: "سخان كهربائي",
      opt_ac: "مكيف (توصيل كهربائي)",
      opt_emergency: "طوارئ 24/7",
      opt_other: "أخرى",

      footer_about: "شريكك الموثوق لجميع أشغال الكهرباء في مراكش. جودة، سلامة وسرعة.",
      footer_links: "روابط سريعة",
      footer_services: "خدماتنا",
      footer_contact: "التواصل",
      footer_copy: "كهربائي مراكش MH. جميع الحقوق محفوظة.",
      footer_made: "خدمات كهربائية احترافية بمراكش",

      wa_greeting: "سلام، كهربائي مراكش MH،",
      wa_name: "الاسم",
      wa_phone: "الهاتف",
      wa_service: "الخدمة",
      wa_message: "الرسالة"
    },

    en: {
      brand_sub: "Electrician Marrakech",
      topbar_location: "Marrakech, Morocco",
      topbar_hours: "Available 24/7",
      nav_home: "Home",
      nav_services: "Services",
      nav_about: "About",
      nav_why: "Why Us",
      nav_contact: "Contact",

      hero_eyebrow: "Your trusted electrician in Marrakech",
      hero_title_1: "Electrical solutions",
      hero_title_2: "fast & reliable",
      hero_lead: "Electrical installation, troubleshooting, and maintenance for homes, apartments, shops, and offices. Professional service in Marrakech and nearby areas.",
      hero_call: "Call now",
      hero_whatsapp: "WhatsApp",
      trust_1: "Guaranteed work",
      trust_2: "Fast response",
      trust_3: "Professional service",

      card_title: "24/7 Emergency Repair",
      card_text: "Electrical problem? We respond quickly in Marrakech to fix your issue safely and efficiently.",
      card_li1: "Accurate diagnosis",
      card_li2: "Transparent pricing",
      card_li3: "Safety guaranteed",
      card_btn: "Get a free quote",

      services_eyebrow: "Our services",
      services_title: "All the electrical services you need",
      services_lead: "We provide a complete range of electrical services for homeowners and businesses in Marrakech.",

      srv1_title: "Electrical installation",
      srv1_desc: "Complete installations for new homes, apartments, shops, and offices, following safety standards.",
      srv2_title: "Troubleshooting & repair",
      srv2_desc: "Fast diagnosis and repair of outages, short circuits, power cuts, and electrical faults.",
      srv3_title: "Electrical panels",
      srv3_desc: "Installation, upgrades, and repair of electrical panels, circuit breakers, and fuses.",
      srv4_title: "Indoor & outdoor lighting",
      srv4_desc: "Installation of chandeliers, LED spots, wall lights, garden and facade lighting for a modern look.",
      srv5_title: "Wiring & renovation",
      srv5_desc: "Renovation of old wiring, bringing systems up to standard, and replacing damaged cables.",
      srv6_title: "Electrical maintenance",
      srv6_desc: "Regular preventive maintenance to keep your electrical system safe and reliable.",
      srv7_title: "Outlets & switches",
      srv7_desc: "Installation and replacement of outlets, switches, dimmers, and specialized sockets.",
      srv8_title: "Electric water heater",
      srv8_desc: "Safe electrical connection and troubleshooting for water heaters and boilers.",
      srv9_title: "Air conditioning wiring",
      srv9_desc: "Power supply and electrical connection for split AC units and cooling systems.",
      srv10_title: "24/7 electrical emergency",
      srv10_desc: "Emergency call-outs at any hour in Marrakech for dangerous faults and unexpected outages.",
      srv10_link: "Call now",

      about_eyebrow: "About us",
      about_title: "A professional electrician serving Marrakech",
      about_lead: "Électricien Marrakech MH supports you with all electrical work, from small repairs to complete installations. We put quality, safety, and customer satisfaction at the heart of every job.",
      about_badge: "Your local<br/>expert",
      about_p1_title: "Careful and safe work",
      about_p1_desc: "Every job is carried out with strict respect for electrical safety standards.",
      about_p2_title: "Clear and honest quote",
      about_p2_desc: "We explain the issue and provide a transparent price before starting the work.",
      about_p3_title: "Local service in Marrakech",
      about_p3_desc: "Fast response across all neighborhoods of Marrakech and surrounding areas.",
      about_cta: "Contact us",

      why_eyebrow: "Why choose us",
      why_title: "Quality and trust come first",
      why1_title: "Fast response",
      why1_desc: "Quick replies and prompt intervention, even for emergencies.",
      why2_title: "Safety",
      why2_desc: "Work performed to safety standards to protect your family and property.",
      why3_title: "Fair prices",
      why3_desc: "Transparent, competitive rates with a free quote before any work.",
      why4_title: "Customer satisfaction",
      why4_desc: "Friendly, clean, and professional service with lasting results.",

      work_eyebrow: "Our work",
      work_title: "Quality visible in every detail",
      work_lead: "Clean, modern, and safe installations for all types of projects.",
      work_cap1: "Professional installation",
      work_cap2: "Modern lighting",
      work_cap3: "Wiring & maintenance",

      cta_kicker: "Need an electrician in Marrakech?",
      cta_title: "We handle everything, from A to Z.",
      cta_text: "Call us now for a free quote and fast service.",
      cta_whatsapp: "Chat on WhatsApp",

      contact_eyebrow: "Contact us",
      contact_title: "Request your free quote",
      contact_lead: "Tell us what you need and we'll get back to you quickly. For emergencies, call us directly.",
      contact_phone_label: "Phone",
      contact_whatsapp_value: "Send a message",
      contact_city_label: "City",
      contact_city_value: "Marrakech, Morocco",
      contact_hours_label: "Availability",
      contact_hours_value: "24 hours / 7 days",

      form_name: "Full name",
      form_name_ph: "Your name",
      form_phone: "Phone",
      form_phone_ph: "Your phone number",
      form_service: "Requested service",
      form_message: "Message",
      form_message_ph: "Describe your problem or what you need...",
      form_submit: "Send on WhatsApp",
      form_note: "When you click, your message will be prepared in WhatsApp for quick sending.",

      opt_installation: "Electrical installation",
      opt_repair: "Troubleshooting / Repair",
      opt_panel: "Electrical panel",
      opt_lighting: "Lighting",
      opt_wiring: "Wiring / Renovation",
      opt_maintenance: "Maintenance",
      opt_waterheater: "Water heater",
      opt_ac: "Air conditioning (wiring)",
      opt_emergency: "24/7 Emergency",
      opt_other: "Other",

      footer_about: "Your trusted partner for all electrical work in Marrakech. Quality, safety, and speed.",
      footer_links: "Quick links",
      footer_services: "Our services",
      footer_contact: "Contact",
      footer_copy: "Électricien Marrakech MH. All rights reserved.",
      footer_made: "Professional electrical service in Marrakech",

      wa_greeting: "Hello Électricien Marrakech MH,",
      wa_name: "Name",
      wa_phone: "Phone",
      wa_service: "Service",
      wa_message: "Message"
    }
  };

  const STORAGE_KEY = 'mh_lang';
  const DEFAULT_LANG = 'fr';
  const SUPPORTED = ['fr', 'ar', 'en'];

  function getInitialLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    return DEFAULT_LANG;
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations[DEFAULT_LANG];
    const html = document.documentElement;

    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.body.setAttribute('dir', html.dir);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].indexOf('<br') !== -1) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  function setupLangSwitcher() {
    document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        applyLanguage(lang);
      });
    });
  }

  function setupMobileNav() {
    var toggle = document.getElementById('navToggle');
    var menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    menu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('open')) return;
      if (menu.contains(e.target) || toggle.contains(e.target)) return;
      menu.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  function setupContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
      var dict = translations[lang] || translations[DEFAULT_LANG];

      var name = (document.getElementById('name').value || '').trim();
      var phone = (document.getElementById('phone').value || '').trim();
      var serviceSelect = document.getElementById('service');
      var serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
      var message = (document.getElementById('message').value || '').trim();

      var text = dict.wa_greeting + '\n\n'
        + dict.wa_name + ': ' + name + '\n'
        + dict.wa_phone + ': ' + phone + '\n'
        + dict.wa_service + ': ' + serviceText + '\n'
        + dict.wa_message + ': ' + message;

      var url = 'https://wa.me/212601373008?text=' + encodeURIComponent(text);
      window.open(url, '_blank');
    });
  }

  function setYear() {
    var y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
  }

  function setupHeaderShadow() {
    var header = document.getElementById('header');
    if (!header) return;
    function onScroll() {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.10)';
      } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.04)';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', function () {
    setYear();
    setupLangSwitcher();
    setupMobileNav();
    setupContactForm();
    setupHeaderShadow();
    applyLanguage(getInitialLang());
  });
})();
