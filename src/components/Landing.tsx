import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Gamepad2, Gauge, MapPin, Menu, Monitor, MonitorPlay, Plus, ShieldCheck, Smartphone, Timer, Wifi, X } from "lucide-react";
import sceneDark from "../assets/proton-scene-dark.asset.json";
import sceneLight from "../assets/proton-scene-light.asset.json";
import { ProtonLogo } from "./ProtonLogo";

// Every purchase and trial button leads to this one checkout URL; VITE_CHECKOUT_URL overrides it.
const checkoutUrl = import.meta.env["VITE_CHECKOUT_URL"] || "https://storage.googleapis.com/static-26oyak7c/go?utm_source=adguard&utm_medium=landing&utm_campaign=proton";

// Opens the checkout in a centred pop-up window. When the browser blocks it (or the visitor uses a
// modifier key), the click falls through to the plain link, which opens the checkout in a new tab.
function openCheckout(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const width = Math.min(520, window.screen.availWidth);
  const height = Math.min(760, window.screen.availHeight);
  const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
  const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
  const popup = window.open(checkoutUrl, "checkout", `popup=yes,width=${width},height=${height},left=${left},top=${top},scrollbars=yes,resizable=yes`);
  if (!popup) return;
  event.preventDefault();
  popup.opener = null;
  popup.focus();
}
const checkoutLinkProps = { href: checkoutUrl, target: "_blank", rel: "noopener", onClick: openCheckout };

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
  { title: "Что я покупаю?", text: "Подписку Proton — быстрое и стабильное соединение для всех ваших задач в интернете. После оплаты вы получите инструкцию и данные для подключения в приложении Proton." },
  { title: "Можно ли сначала попробовать?", text: "Да, доступен пробный доступ на 48 часов. Как его получить — смотрите на сайте оформления." },
  { title: "Где и в каких сетях это работает?", text: "Во всех регионах РФ, на всех мобильных операторах и у провайдеров домашнего интернета. Доступ сохраняется и во время режимов ЧС." },
  { title: "Как подключиться после оплаты?", text: "Следуйте инструкции на сайте оформления: установите приложение Proton и добавьте в него данные подписки. Затем выберите локацию и включите подключение." },
  { title: "На каких устройствах работает Proton?", text: "Proton работает на iPhone, iPad, Android, Windows, macOS, Linux и Android TV. Количество устройств и условия подписки уточняйте на сайте оформления." },
  { title: "Где выбрать срок и узнать стоимость?", text: "Нажмите «Купить подписку». На отдельном сайте оформления вы сможете посмотреть актуальную стоимость, выбрать период и ознакомиться с условиями оплаты и продления." },
];


function PurchaseLink({ children = "Купить подписку", className = "" }: { children?: ReactNode; className?: string }) {
  return <a className={`purchase-link ${className}`} {...checkoutLinkProps}>{children}<ArrowUpRight size={19} aria-hidden="true" /></a>;
}
function Brand() { return <a className="brand" href="#top" aria-label="Proton — в начало"><ProtonLogo /></a>; }

export function Landing({ theme = "dark" }: { theme?: LandingTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const closeMenu = () => setMenuOpen(false);
  // Each theme gets its own hero art: a glowing night globe for the dark variant and an airy lavender one for the light variant.
  const scene = theme === "light" ? sceneLight : sceneDark;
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
        <div className="hero-grid wrap"><div className="hero-copy"><div className="pill"><span className="status-dot" />Подписка Proton</div>
          <h1 id="hero-title">Proton — быстрый интернет <span>в любой сети</span></h1>
          <p className="hero-description">Высокая скорость, низкий пинг и выбор локаций. Работает по всей России — на любом операторе и домашнем интернете.</p>
          <div className="hero-buttons"><PurchaseLink /><a className="ghost-link" {...checkoutLinkProps}>Попробовать 48 часов <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <div className="hero-note"><Timer size={15} aria-hidden="true" /><span>iOS, Android, Windows, macOS, Linux и Android TV. Подключение за пару минут.</span></div>
        </div>
        <div className="hero-art"><img src={scene.url} alt="" width="1600" height="900" fetchPriority="high" /></div></div>
        <div className="wrap"><div className="hero-stats"><div><strong>48 часов</strong><span>Пробный доступ</span></div><div><strong>Вся РФ</strong><span>Все регионы</span></div><div><strong>Любая сеть</strong><span>Операторы и провайдеры</span></div><div><strong>Все платформы</strong><span>Телефон, компьютер, ТВ</span></div></div></div>
      </section>
      <section id="advantages" className="section wrap" aria-labelledby="advantages-title"><div className="section-heading"><div><div className="kicker">Скорость и стабильность</div><h2 id="advantages-title">Интернет, который<br /><span>просто работает.</span></h2></div><p>Скорость, стабильность и доступ там, где это действительно нужно.</p></div>
        <div className="feature-grid">{features.map(({ icon: Icon, title, text, tags, wide }) => <article key={title} className={`feature ${wide ? "feature-wide" : ""}`}><div className="feature-icon"><Icon size={22} aria-hidden="true" /></div><h3>{title}</h3><p>{text}</p><div className="feature-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        <div id="trial" className="trial-banner"><div className="trial-time" aria-hidden="true"><strong>48</strong><span>часов</span></div><div className="trial-text"><h3>Пробный доступ на 48 часов</h3><p>Проверьте скорость, локации и стабильность на своих устройствах и в своей сети.</p></div><PurchaseLink>Попробовать</PurchaseLink></div>
      </section>
      <section id="start" className="how-section section wrap" aria-labelledby="start-title"><div className="section-heading"><div><div className="kicker">Три простых шага</div><h2 id="start-title">От покупки<br /><span>до подключения.</span></h2></div><p>Ничего сложного: оформление, установка и подключение занимают пару минут.</p></div>
        <div className="steps"><article><span className="step-number">01</span><h3>Оформите подписку</h3><p>Перейдите на сайт оплаты, выберите удобный срок или начните с пробного доступа на 48 часов.</p><a className="step-link" {...checkoutLinkProps}>Выбрать подписку <ArrowUpRight size={16} aria-hidden="true" /></a></article><article><span className="step-number">02</span><h3>Установите приложение</h3><p>Скачайте приложение Proton для своего устройства по инструкции после покупки.</p><span className="step-detail"><Smartphone size={15} aria-hidden="true" /><Monitor size={15} aria-hidden="true" /> Телефон, компьютер или ТВ</span></article><article><span className="step-number">03</span><h3>Добавьте и подключитесь</h3><p>Добавьте данные подписки в приложение, выберите локацию и включите подключение. Готово!</p><span className="step-detail"><Check size={15} aria-hidden="true" /> Можно пользоваться</span></article></div>
      </section>
      <section id="subscription" className="wrap" aria-labelledby="subscription-title"><div className="subscription-panel"><div className="pill"><span className="status-dot" />Ваш следующий шаг</div><h2 id="subscription-title">Попробуйте Proton<br /><span>уже сегодня.</span></h2><p>Скорость, низкий пинг и доступ по всей России. Оформите подписку Proton — или начните с 48 часов.</p><PurchaseLink /><span className="checkout-note">Сроки и стоимость — на сайте оформления</span></div></section>
      <section id="faq" className="faq-section section wrap" aria-labelledby="faq-title"><div className="faq-intro"><div className="kicker">Вопросы и ответы</div><h2 id="faq-title">Остались<br /><span>вопросы?</span></h2><p>Самое важное — здесь. Остальное — на сайте оформления.</p><PurchaseLink /></div><div className="faq-list">{questions.map((question, index) => <div key={question.title} className={`faq-item ${openQuestion === index ? "is-open" : ""}`}><h3><button aria-expanded={openQuestion === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{question.title}<Plus size={20} aria-hidden="true" /></button></h3><div id={`faq-answer-${index}`} hidden={openQuestion !== index}><p>{question.text}</p></div></div>)}</div></section>
    </main>
    <footer className="site-footer wrap"><div className="footer-top"><Brand /><span>Быстрый интернет в любой сети.</span><a href="#top">Наверх <ArrowUpRight size={15} aria-hidden="true" /></a></div><div className="footer-bottom"><p>Подписка Proton — быстрый и стабильный интернет. Оформляется на отдельном сайте.<br />Условия, стоимость и способы оплаты указаны на сайте оформления.</p><span>© {new Date().getFullYear()} Подписка Proton</span></div></footer>
    {hydrated && <div className="mobile-purchase-bar" data-testid="mobile-purchase-bar"><span>Пробный доступ<br /><strong>48 часов</strong></span><PurchaseLink /></div>}
  </div>;
}
