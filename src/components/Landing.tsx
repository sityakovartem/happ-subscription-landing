import { useEffect, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Check, Gamepad2, Gauge, MapPin, Menu, Monitor, MonitorPlay, Plus, ShieldCheck, Smartphone, Timer, Wifi, X } from "lucide-react";
import archesDark from "../assets/incy-arches-dark.asset.json";
import archesLight from "../assets/incy-arches-light.asset.json";

// Replace this placeholder URL or set VITE_CHECKOUT_URL when adding the checkout and tracking tags.
const checkoutUrl = import.meta.env["VITE_CHECKOUT_URL"] || "https://example.com/checkout";

export type LandingTheme = "dark" | "light";

const navLinks = [
  { href: "#advantages", label: "Преимущества" },
  { href: "#trial", label: "Пробный доступ" },
  { href: "#start", label: "Как подключить" },
  { href: "#faq", label: "Вопросы" },
];

const features = [
  { icon: Gauge, wide: true, title: "Высокая скорость — без ожидания", text: "Видео в высоком качестве, быстрые загрузки и страницы, которые открываются сразу. Интернет работает так, как вы привыкли.", tags: ["4K-видео", "Быстрые загрузки", "Стабильно"] },
  { icon: Gamepad2, title: "Низкий пинг", text: "Быстрый отклик для игр, звонков и видеовстреч — без задержек и подвисаний.", tags: ["Игры", "Звонки"] },
  { icon: MapPin, title: "Выбор локаций", text: "Серверы в разных странах: выбирайте подходящую локацию и переключайтесь в одно касание.", tags: ["Разные страны", "Одно касание"] },
  { icon: MonitorPlay, title: "YouTube без рекламы", text: "Специальные серверы для YouTube: смотрите видео без рекламных пауз.", tags: ["Отдельные серверы"] },
  { icon: ShieldCheck, title: "На связи, когда это важно", text: "Доступ в интернет сохраняется и во время режимов ЧС, когда сеть работает с ограничениями.", tags: ["Режимы ЧС"] },
  { icon: Wifi, wide: true, title: "Вся Россия. Любая сеть.", text: "Работает во всех регионах РФ, на всех мобильных операторах и у провайдеров домашнего интернета.", tags: ["Все регионы РФ", "Мобильные операторы", "Домашний интернет"] },
];

const questions = [
  { title: "Что я покупаю?", text: "Вы оформляете подписку для подключения через INCY. Само приложение устанавливается отдельно, а полученная ссылка подписки добавляется в него после покупки." },
  { title: "Можно ли сначала попробовать?", text: "Да, доступен пробный доступ на 48 часов. Как его получить — смотрите на сайте оформления." },
  { title: "Где и в каких сетях это работает?", text: "Во всех регионах РФ, на всех мобильных операторах и у провайдеров домашнего интернета. Доступ сохраняется и во время режимов ЧС." },
  { title: "Как подключиться после оплаты?", text: "Следуйте инструкции на сайте оформления: установите INCY, скопируйте ссылку подписки и добавьте её в приложение. Затем выберите локацию и включите подключение." },
  { title: "На каких устройствах работает INCY?", text: "INCY доступен для iPhone, iPad, Android, Windows и macOS. Количество устройств и условия подписки уточняйте на сайте оформления." },
  { title: "INCY уже установлен. Что дальше?", text: "Оформите подписку и добавьте полученную ссылку в приложение. Устанавливать INCY повторно не нужно." },
  { title: "Где выбрать срок и узнать стоимость?", text: "Нажмите «Купить подписку». На отдельном сайте оформления вы сможете посмотреть актуальную стоимость, выбрать период и ознакомиться с условиями оплаты и продления." },
];

const barHeights = [38, 62, 80, 55, 70, 92, 48, 66, 84, 58, 74, 100, 64, 52, 78, 90, 60, 72];

function PurchaseLink({ children = "Купить подписку", className = "" }: { children?: ReactNode; className?: string }) {
  return <a className={`purchase-link ${className}`} href={checkoutUrl} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
function Brand() { return <a className="brand" href="#top" aria-label="INCY — в начало"><img src="/favicon.svg" alt="" width="32" height="32" /><span>INCY</span></a>; }

export function Landing({ theme = "dark" }: { theme?: LandingTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const closeMenu = () => setMenuOpen(false);
  // Each theme gets its own hero art: black arches for the dark canvas, white ones for the light canvas.
  const arches = theme === "light" ? archesLight : archesDark;
  return <div id="top" className={`landing theme-${theme}`} data-theme={theme}>
    <a href="#main" className="skip-link">К содержимому</a>
    <div className="site-header-bar"><header className="site-header wrap">
      <Brand />
      <nav className="desktop-nav" aria-label="Основная навигация">{navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <div className="header-actions"><PurchaseLink className="header-purchase" /><button className="menu-button" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
      {menuOpen && <nav id="mobile-nav" className="mobile-nav" aria-label="Мобильная навигация">{navLinks.map((link) => <a key={link.href} onClick={closeMenu} href={link.href}>{link.label}</a>)}<PurchaseLink /></nav>}
    </header></div>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy wrap"><div className="pill"><span className="status-dot" />Подписка для INCY · iOS, Android, Windows и macOS</div>
          <h1 id="hero-title">Быстрый интернет.<br /><span>В любой сети.</span></h1>
          <p className="hero-description">Высокая скорость, низкий пинг и выбор локаций. Работает по всей России — на любом операторе и домашнем интернете.</p>
          <div className="hero-buttons"><PurchaseLink /><a className="ghost-link" href="#advantages">Преимущества <ArrowDown size={17} aria-hidden="true" /></a></div>
          <div className="hero-note"><Timer size={15} aria-hidden="true" /><span>Пробный доступ на 48 часов. Простое подключение.</span></div>
        </div>
        <div className="hero-art"><img src={arches.url} alt="" width="1904" height="816" fetchPriority="high" />
          <div className="connection-card" aria-hidden="true"><div className="cc-top"><span><span className="status-dot" />Соединение активно</span><span>INCY</span></div>
            <div className="cc-row"><div><small>Локация</small><strong>Самая быстрая</strong></div><span className="mono">низкий пинг</span></div>
            <div className="cc-bars">{barHeights.map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 90}ms` }} />)}</div>
          </div>
        </div>
        <div className="wrap"><div className="hero-stats"><div><strong>48 часов</strong><span>Пробный доступ</span></div><div><strong>Вся РФ</strong><span>Все регионы</span></div><div><strong>Любая сеть</strong><span>Операторы и провайдеры</span></div><div><strong>4 платформы</strong><span>Телефон и компьютер</span></div></div></div>
      </section>
      <section id="advantages" className="section wrap" aria-labelledby="advantages-title"><div className="section-heading"><div><div className="kicker">Скорость и стабильность</div><h2 id="advantages-title">Интернет, который<br /><span>просто работает.</span></h2></div><p>Скорость, стабильность и доступ там, где это действительно нужно.</p></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, text, tags, wide }) => <article key={title} className={`feature ${wide ? "feature-wide" : ""}`}><div className="feature-icon"><Icon size={22} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p><div className="feature-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        <div id="trial" className="trial-banner"><div className="trial-time" aria-hidden="true"><strong>48</strong><span>часов</span></div><div className="trial-text"><h3>Пробный доступ на 48 часов</h3><p>Проверьте скорость, локации и стабильность на своих устройствах и в своей сети.</p></div><PurchaseLink>Попробовать</PurchaseLink></div>
      </section>
      <section id="start" className="how-section section wrap" aria-labelledby="start-title"><div className="section-heading"><div><div className="kicker">Три простых шага</div><h2 id="start-title">От покупки<br /><span>до подключения.</span></h2></div><p>Ничего сложного: оформление, установка и подключение занимают пару минут.</p></div>
        <div className="steps"><article><span className="step-number">01</span><h3>Оформите подписку</h3><p>Перейдите на сайт оплаты, выберите удобный срок или начните с пробного доступа на 48 часов.</p><a className="step-link" href={checkoutUrl} target="_blank" rel="noopener noreferrer">Выбрать подписку <ArrowUpRight size={16} aria-hidden="true" /></a></article><article><span className="step-number">02</span><h3>Установите INCY</h3><p>Скачайте приложение для своего устройства по инструкции после покупки.</p><span className="step-detail"><Smartphone size={15} aria-hidden="true" /><Monitor size={15} aria-hidden="true" /> Телефон или компьютер</span></article><article><span className="step-number">03</span><h3>Добавьте и подключитесь</h3><p>Добавьте ссылку подписки в INCY, выберите локацию и включите подключение. Готово!</p><span className="step-detail"><Check size={15} aria-hidden="true" /> Можно пользоваться</span></article></div>
      </section>
      <section id="subscription" className="wrap" aria-labelledby="subscription-title"><div className="subscription-panel"><div className="pill"><span className="status-dot" />Ваш следующий шаг</div><h2 id="subscription-title">Ваше соединение.<br /><span>Одно нажатие.</span></h2><p>Скорость, низкий пинг и доступ по всей России. Оформите подписку для INCY — или начните с 48 часов.</p><PurchaseLink /><span className="checkout-note">Сроки и стоимость — на сайте оформления</span></div></section>
      <section id="faq" className="faq-section section wrap" aria-labelledby="faq-title"><div className="faq-intro"><div className="kicker">Вопросы и ответы</div><h2 id="faq-title">Остались<br /><span>вопросы?</span></h2><p>Самое важное — здесь. Остальное — на сайте оформления.</p><PurchaseLink /></div><div className="faq-list">{questions.map((question, index) => <div key={question.title} className={`faq-item ${openQuestion === index ? "is-open" : ""}`}><h3><button aria-expanded={openQuestion === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question.title}<Plus size={20} aria-hidden="true" /></button></h3><div id={`faq-answer-${index}`} hidden={openQuestion !== index}><p>{question.text}</p></div></div>)}</div></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-top"><Brand /><span>Быстрый интернет в любой сети.</span><a href="#top">Наверх <ArrowUpRight size={15} aria-hidden="true" /></a></div><div className="footer-bottom"><p>INCY — приложение для подключения. Подписка приобретается отдельно на сайте оформления.<br />Условия, стоимость и способы оплаты определяет поставщик подписки.</p><span>© {new Date().getFullYear()} INCY</span></div></footer>
    {hydrated && <div className="mobile-purchase-bar" data-testid="mobile-purchase-bar"><span>Пробный доступ<br /><strong>48 часов</strong></span><PurchaseLink /></div>}
  </div>;
}
