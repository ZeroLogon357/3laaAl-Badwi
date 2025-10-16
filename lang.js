// ملف اللغات - يدعم ترجمة النصوص تلقائياً
const translations = {
  ar: {
    home: "الرئيسية",
    services: "الخدمات",
    certificates: "الشهادات",
    projects: "الأعمال",
    contact: "تواصل",
    about: "نبذة عني",
    cyberServices: "الخدمات السيبرانية",
    myCertificates: "شهاداتي",
    myProjects: "مشاريعي",
    contactMe: "تواصل معي",
    send: "إرسال",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "رسالتك",
  },
  en: {
    home: "Home",
    services: "Services",
    certificates: "Certificates",
    projects: "Projects",
    contact: "Contact",
    about: "About Me",
    cyberServices: "Cyber Services",
    myCertificates: "My Certificates",
    myProjects: "My Projects",
    contactMe: "Contact Me",
    send: "Send",
    name: "Name",
    email: "Email",
    message: "Your Message",
  },
  es: {
    home: "Inicio",
    services: "Servicios",
    certificates: "Certificados",
    projects: "Proyectos",
    contact: "Contacto",
    about: "Sobre mí",
    cyberServices: "Servicios Cibernéticos",
    myCertificates: "Mis Certificados",
    myProjects: "Mis Proyectos",
    contactMe: "Contáctame",
    send: "Enviar",
    name: "Nombre",
    email: "Correo electrónico",
    message: "Tu mensaje",
  },
  de: {
    home: "Startseite",
    services: "Dienstleistungen",
    certificates: "Zertifikate",
    projects: "Projekte",
    contact: "Kontakt",
    about: "Über mich",
    cyberServices: "Cyber-Dienstleistungen",
    myCertificates: "Meine Zertifikate",
    myProjects: "Meine Projekte",
    contactMe: "Kontaktieren Sie mich",
    send: "Senden",
    name: "Name",
    email: "E-Mail",
    message: "Ihre Nachricht",
  },
  fr: {
    home: "Accueil",
    services: "Services",
    certificates: "Certificats",
    projects: "Projets",
    contact: "Contact",
    about: "À propos de moi",
    cyberServices: "Services Cyber",
    myCertificates: "Mes Certificats",
    myProjects: "Mes Projets",
    contactMe: "Contactez-moi",
    send: "Envoyer",
    name: "Nom",
    email: "E-mail",
    message: "Votre message",
  },
  nl: {
    home: "Home",
    services: "Diensten",
    certificates: "Certificaten",
    projects: "Projecten",
    contact: "Contact",
    about: "Over mij",
    cyberServices: "Cyberdiensten",
    myCertificates: "Mijn Certificaten",
    myProjects: "Mijn Projecten",
    contactMe: "Contact opnemen",
    send: "Verzenden",
    name: "Naam",
    email: "E-mail",
    message: "Uw bericht",
  },
  zh: {
    home: "主页",
    services: "服务",
    certificates: "证书",
    projects: "项目",
    contact: "联系",
    about: "关于我",
    cyberServices: "网络服务",
    myCertificates: "我的证书",
    myProjects: "我的项目",
    contactMe: "联系我",
    send: "发送",
    name: "姓名",
    email: "电子邮件",
    message: "您的信息",
  },
  ru: {
    home: "Главная",
    services: "Услуги",
    certificates: "Сертификаты",
    projects: "Проекты",
    contact: "Контакт",
    about: "Обо мне",
    cyberServices: "Киберуслуги",
    myCertificates: "Мои сертификаты",
    myProjects: "Мои проекты",
    contactMe: "Связаться со мной",
    send: "Отправить",
    name: "Имя",
    email: "Эл. почта",
    message: "Ваше сообщение",
  },
  ja: {
    home: "ホーム",
    services: "サービス",
    certificates: "証明書",
    projects: "プロジェクト",
    contact: "連絡先",
    about: "私について",
    cyberServices: "サイバーサービス",
    myCertificates: "私の証明書",
    myProjects: "私のプロジェクト",
    contactMe: "お問い合わせ",
    send: "送信",
    name: "名前",
    email: "メール",
    message: "あなたのメッセージ",
  }
};

function setLanguage(lang) {
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
    const key = el.getAttribute('data-translate-placeholder');
    if (translations[lang] && translations[lang][key]) {
      el.setAttribute('placeholder', translations[lang][key]);
    }
  });
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

// مثال: تغيير اللغة عند الضغط على زر معين
// document.getElementById('langToggle').onclick = function() {
//   setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
// };

// يمكنك استدعاء setLanguage('ar') أو setLanguage('en') حسب الحاجة

export { setLanguage };
