import { CardApplication } from './CardApplication';
import card from '../assets/platinum-card.jpg';
import logo from '../assets/neoflex.png';
import money from '../assets/money.svg';
import calendar from '../assets/calendar.svg';
import clock from '../assets/clock.svg';
import bag from '../assets/bag.svg';
import creditCard from '../assets/credit-card.svg';

const benefits = [
  {
    icon: money,
    title: 'Up to 50 000 ₽',
    text: 'Cash and transfers without commission and percent',
  },
  {
    icon: calendar,
    title: 'Up to 160 days',
    text: 'Without percent on the loan',
  },
  {
    icon: clock,
    title: 'Free delivery',
    text: 'We will deliver your card by courier at a convenient place and time for you',
  },
  {
    icon: bag,
    title: 'Up to 12 months',
    text: 'No percent. For equipment, clothes and other purchases in installments',
  },
  {
    icon: creditCard,
    title: 'Convenient deposit and withdrawal',
    text: 'At any ATM. Top up your credit card for free with cash or transfer from other cards',
  },
];
const steps = [
  'Fill out an online application - you do not need to visit the bank',
  'Find out the bank’s decision immediately after filling out the application',
  'The bank will deliver the card free of charge, wherever convenient, to your city',
];
const footerItems = [
  'About bank',
  'Ask a Question',
  'Quality of service',
  'Requisites',
  'Press center',
  'Bank career',
  'Investors',
  'Analytics',
  'Business and processes',
  'Compliance and business ethics',
];

function Header() {
  return (
    <header className="header container">
      <a className="header__brand" href="/">
        NeoBank
      </a>
      <nav aria-label="Main menu">
        <ul className="header__menu">
          <li>
            <a aria-current="page" href="/loan">
              Credit card
            </a>
          </li>
          <li>Product</li>
          <li>Account</li>
          <li>Resources</li>
        </ul>
      </nav>
      <span className="button header__bank">Online Bank</span>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero panel" aria-labelledby="loan-title">
      <div className="hero__content">
        <h1 id="loan-title">Platinum digital credit card</h1>
        <p className="hero__description">
          Our best credit card. Suitable for everyday spending and shopping.
          <br />
          Cash withdrawals and transfers without commission and interest.
        </p>
        <dl className="hero__terms">
          {[
            ['Up to 160 days', 'No percent'],
            ['Up to 600 000 ₽', 'Credit limit'],
            ['0 ₽', 'Card service is free'],
          ].map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <a className="button hero__apply" href="#application">
          Apply for card
        </a>
      </div>
      <img
        className="hero__card"
        src={card}
        alt="Platinum digital credit card"
        width="380"
        height="226"
      />
    </section>
  );
}

function AboutCard() {
  return (
    <section className="details" id="about-card" aria-label="About card">
      <ul className="details__menu">
        {['About card', 'Rates and conditions', 'Cashback', 'FAQ'].map(
          (label) => (
            <li key={label}>{label}</li>
          ),
        )}
      </ul>
      <div className="details__benefits">
        {benefits.map(({ icon, title, text }) => (
          <article className="benefit panel" key={title}>
            <img src={icon} width="40" height="40" alt="" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <img src={logo} width="158" height="50" alt="Neoflex" />
          <address className="footer__contacts">
            <a href="tel:+74959842513">+7 (495) 984 25 13</a>
            <a href="mailto:info@neoflex.ru">info@neoflex.ru</a>
          </address>
        </div>
        <ul className="footer__menu">
          {footerItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="footer__cookies">
          We use cookies to personalize our services and improve the user
          experience of our website. Cookies are small files containing
          information about previous visits to a website. If you do not want to
          use cookies, please change your browser settings
        </p>
      </div>
    </footer>
  );
}

export function LoanPage() {
  return (
    <>
      <Header />
      <main className="loan-page container">
        <Hero />
        <AboutCard />
        <section className="steps" aria-labelledby="steps-title">
          <h2 id="steps-title">How to get a card</h2>
          <ol className="steps__list">
            {steps.map((step, i) => (
              <li key={step}>
                <div className="steps__marker" aria-hidden="true">
                  <span>{i + 1}</span>
                </div>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </section>
        <CardApplication />
      </main>
      <Footer />
    </>
  );
}
