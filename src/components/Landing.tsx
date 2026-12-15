import { useEffect, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, Gamepad2, Gauge, Globe2, Laptop, MapPin, Menu, Monitor, MonitorPlay, Plus, ShieldCheck, Smartphone, Sparkles, Timer, Wifi, X, Zap } from "lucide-react";
import logo from "../assets/happ-logo.asset.json";
import sculptureDark from "../assets/happ-sculpture.asset.json";
import sculptureLight from "../assets/happ-sculpture-light.asset.json";

// Replace this placeholder URL or set VITE_CHECKOUT_URL when adding the checkout and tracking tags.
const checkoutUrl = import.meta.env["VITE_CHECKOUT_URL"] || "https://example.com/checkout";

export type LandingTheme = "dark" | "light";

const features = [
  { icon: Gauge, title: "Высокая скорость", text: "Видео в высоком качестве, быстрые загрузки и страницы, которые открываются сразу." },
  { icon: MapPin, title: "Выбор локаций", text: "Серверы в разных странах: выбирайте подходящую локацию и переключайтесь в одно касание." },
  { icon: Gamepad2, title: "Низкий пинг", text: "Быстрый отклик для игр, звонков и видеовстреч — без задержек и подвисаний." },
  { icon: MonitorPlay, title: "YouTube без рекламы", text: "Специальные серверы для YouTube: смотрите видео без рекламных пауз." },
  { icon: ShieldCheck, title: "На связи, когда это важно", text: "Доступ в интернет сохраняется и во время режимов ЧС, когда сеть работает с ограничениями." },
  { icon: Wifi, title: "Вся Россия. Любая сеть", text: "Работает во всех регионах РФ, на всех мобильных операторах и у провайдеров домашнего интернета." },
];

const questions = [
  { title: "Что я покупаю?", text: "Вы оформляете подписку для подключения через Happ. Само приложение устанавливается отдельно, а полученная ссылка подписки добавляется в него после покупки." },
  { title: "Можно ли сначала попробовать?", text: "Да, доступен пробный доступ на 48 часов. Как его получить — смотрите на сайте оформления." },
  { title: "Где и в каких сетях это работает?", text: "Во всех регионах РФ, на всех мобильных операторах и у провайдеров домашнего интернета. Доступ сохраняется и во время режимов ЧС." },
  { title: "Как подключиться после оплаты?", text: "Следуйте инструкции на сайте оформления: установите Happ, скопируйте ссылку подписки и добавьте её в приложение через кнопку «+». Затем выберите подключение и включите его." },
  { title: "На каких устройствах работает Happ?", text: "Happ доступен для iPhone, iPad, Android, Windows и macOS. Возможность подключения дополнительных устройств и условия подписки уточняйте на сайте оформления." },
  { title: "Happ уже установлен. Что дальше?", text: "Оформите подписку и добавьте полученную ссылку в приложение. Устанавливать Happ повторно не нужно." },
  { title: "Где выбрать срок и узнать стоимость?", text: "Нажмите «Купить подписку». На отдельном сайте оформления вы сможете посмотреть актуальную стоимость, выбрать период и ознакомиться с условиями оплаты и продления." },
];

function PurchaseLink({ children = "Купить подписку", className = "", dark = false }: { children?: ReactNode; className?: string; dark?: boolean }) {
  return <a className={`purchase-link ${dark ? "purchase-dark" : ""} ${className}`} href={checkoutUrl} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
function Brand() { return <a className="brand" href="#top" aria-label="Happ — в начало"><img src={logo.url} alt="Логотип Happ" width="35" height="35" /><span>happ<span className="brand-period">.</span></span></a>; }

export function Landing({ theme = "dark" }: { theme?: LandingTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const closeMenu = () => setMenuOpen(false);
  // Each theme gets its own hero object: the dark one is lit for a graphite canvas, the light one for a white one.
  const sculpture = theme === "light" ? sculptureLight : sculptureDark;
  return <div id="top" className={`landing theme-${theme}`} data-theme={theme}>
    <a href="#main" className="skip-link">К содержимому</a>
    <header className="site-header wrap">
      <Brand />
      <nav className="desktop-nav" aria-label="Основная навигация"><a href="#advantages">Преимущества</a><a href="#trial">Пробный доступ</a><a href="#start">Как подключить</a><a href="#faq">Вопросы</a></nav>
      <div className="header-actions"><PurchaseLink className="header-purchase" /><button className="menu-button" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Мобильная навигация"><a onClick={closeMenu} href="#advantages">Преимущества</a><a onClick={closeMenu} href="#trial">Пробный доступ</a><a onClick={closeMenu} href="#start">Как подключить</a><a onClick={closeMenu} href="#faq">Вопросы</a><PurchaseLink /></nav>}
    </header>
    <main id="main">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy"><div className="eyebrow"><span className="status-dot" />ПОДПИСКА ДЛЯ HAPP. ВАШ ИНТЕРНЕТ.</div>
          <h1 id="hero-title">Подключайтесь<br />к <span>большему.</span></h1>
          <p className="hero-description">Высокая скорость, низкий пинг и выбор локаций.<br className="desktop-break" /> Работает по всей России — в любой сети.</p>
          <div className="hero-buttons"><PurchaseLink /><a className="text-link" href="#advantages">Все преимущества <ArrowRight size={17} /></a></div>
          <div className="hero-note"><Timer size={15} /><span>Пробный доступ на 48 часов. Простое подключение.</span></div>
        </div>
        <div className="hero-visual"><img className="hero-sculpture" src={sculpture.url} alt="Happ — быстрое подключение на телефоне и компьютере" width="1024" height="1024" fetchPriority="high" />
          <div className="connection-card"><div className="connection-icon"><Check size={21} strokeWidth={2.5} /></div><div><strong>Вы подключены</strong><span>Высокая скорость · низкий пинг</span></div><span className="connection-bars"><i /><i /><i /><i /></span></div>
          <div className="visual-caption"><span className="status-dot" /> МЕНЬШЕ ГРАНИЦ. БОЛЬШЕ ВОЗМОЖНОСТЕЙ.</div>
        </div>
        <div className="hero-bottom"><span>Все регионы РФ. Все операторы и домашний интернет.</span><div className="platforms"><span><Smartphone size={16} /> iOS & Android</span><span><Monitor size={16} /> Windows</span><span><Laptop size={16} /> macOS</span></div></div>
      </section>
      <section id="advantages" className="advantages section wrap" aria-labelledby="advantages-title"><div className="section-heading"><div><div className="eyebrow muted">ПРОСТО. БЫСТРО. HAPP.</div><h2 id="advantages-title">Больше свободы.<br />Меньше сложностей.</h2></div><p>Скорость, стабильность и доступ там,<br />где это действительно нужно.</p></div>
        <div className="benefit-grid"><article className="benefit benefit-wide"><div className="benefit-icon"><Globe2 size={25} /></div><h3>Ваш привычный интернет</h3><p>Смотрите, слушайте, общайтесь.<br />Оставайтесь там, где вам нравится.</p><div className="orbit-art" aria-hidden="true"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-ring ring-three" /><Globe2 size={91} strokeWidth={0.75} /><span className="orbit-spark"><Sparkles size={19} /></span></div><span className="card-index">01 / БЕЗ ЛИШНИХ ГРАНИЦ</span></article>
          <article className="benefit"><div className="benefit-icon"><Zap size={25} /></div><h3>Начать — легко</h3><p>Добавьте ссылку подписки<br />и включите подключение.</p><div className="switch-art" aria-hidden="true"><span><Check size={26} /></span><span className="switch-line" /></div><span className="card-index">02 / В ПАРУ КАСАНИЙ</span></article>
          <article className="benefit"><div className="benefit-icon"><Laptop size={25} /></div><h3>С вами. Везде.</h3><p>На телефоне и компьютере.<br />В привычном приложении.</p><div className="devices-art" aria-hidden="true"><Monitor size={87} strokeWidth={1} /><Smartphone size={58} strokeWidth={1.2} /></div><span className="card-index">03 / НА ВАШИХ УСТРОЙСТВАХ</span></article></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, text }) => <article key={title} className="feature"><div className="feature-icon"><Icon size={21} aria-hidden="true" /></div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
        <div id="trial" className="trial-banner"><div className="trial-time" aria-hidden="true"><strong>48</strong><span>часов</span></div><div className="trial-text"><h3>Пробный доступ на 48 часов</h3><p>Проверьте скорость, локации и стабильность на своих устройствах и в своей сети.</p></div><PurchaseLink>Попробовать</PurchaseLink></div>
      </section>
      <section id="start" className="how-section section wrap" aria-labelledby="start-title"><div className="section-heading"><div><div className="eyebrow muted">ОТ ПОКУПКИ ДО ПОДКЛЮЧЕНИЯ</div><h2 id="start-title">Три шага. И вы с Happ.</h2></div><span className="small-tag"><Sparkles size={15} /> Ничего сложного</span></div><div className="steps"><article><span className="step-number">01</span><h3>Оформите подписку</h3><p>Перейдите на сайт оплаты, выберите удобный срок или начните с пробного доступа на 48 часов.</p><a className="step-link" href={checkoutUrl} target="_blank" rel="noopener noreferrer">Выбрать подписку <ArrowUpRight size={16} /></a></article><article><span className="step-number">02</span><h3>Установите Happ</h3><p>Скачайте приложение для своего устройства по инструкции после покупки.</p><span className="step-detail"><Smartphone size={15} /><Monitor size={15} /> Телефон или компьютер</span></article><article><span className="step-number">03</span><h3>Добавьте и подключитесь</h3><p>Вставьте ссылку подписки в Happ через «+», выберите локацию и включите подключение. Готово!</p><span className="step-detail"><Check size={15} /> Можно пользоваться</span></article></div></section>
      <section id="subscription" className="subscription-section wrap" aria-labelledby="subscription-title"><div className="subscription-panel"><div className="subscription-copy"><div className="eyebrow">ВАШ СЛЕДУЮЩИЙ ШАГ</div><h2 id="subscription-title">Всё начинается<br />с одного нажатия.</h2><p>Скорость, низкий пинг и доступ по всей России.<br />Оформите подписку для Happ — или начните с 48 часов.</p><PurchaseLink dark /><span className="checkout-note">Сроки и стоимость — на сайте оформления <ArrowUpRight size={12} /></span></div><div className="subscription-art" aria-hidden="true"><span className="giant-h">h<span>.</span></span><div className="subscription-stamp"><ArrowUpRight size={32} /><span>READY<br />TO CONNECT</span></div></div></div></section>
      <section id="faq" className="faq-section section wrap" aria-labelledby="faq-title"><div className="faq-intro"><div className="eyebrow muted">ВСЁ ПО ПОЛОЧКАМ</div><h2 id="faq-title">Остались<br />вопросы?</h2><p>Самое важное — здесь.<br />Остальное — на сайте оформления.</p></div><div className="faq-list">{questions.map((question, index) => <div key={question.title} className={`faq-item ${openQuestion === index ? "is-open" : ""}`}><h3><button aria-expanded={openQuestion === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question.title}<Plus size={19} /></button></h3><div id={`faq-answer-${index}`} hidden={openQuestion !== index}><p>{question.text}</p></div></div>)}</div></section>
      <section className="last-call wrap"><span>Ваш интернет начинается с Happ.</span><PurchaseLink /></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-top"><Brand /><span>Подключайтесь к большему.</span><a href="#top">Наверх <ArrowUpRight size={15} /></a></div><div className="footer-bottom"><p>Happ — приложение для подключения. Подписка приобретается отдельно на сайте оформления.<br />Условия, стоимость и способы оплаты определяет поставщик подписки.</p><span>© {new Date().getFullYear()} Happ</span></div></footer>
    {hydrated && <div className="mobile-purchase-bar" data-testid="mobile-purchase-bar"><span>Пробный доступ<br /><strong>48 часов</strong></span><PurchaseLink /></div>}
  </div>;
}
