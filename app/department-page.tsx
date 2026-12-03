import type { Metadata } from 'next';
import Link from 'next/link';
import type { Department } from './departments-data';
import { departments } from './departments-data';

function Logo() {
  return (
    <span className="logo" dir="ltr">
      goo
      <i aria-hidden="true" />
    </span>
  );
}

export function getDepartmentMetadata(department: Department): Metadata {
  return {
    title: `${department.name} | GOO`,
    description: department.subheadline,
    openGraph: {
      title: `${department.name} | GOO`,
      description: department.subheadline,
      locale: 'he_IL',
      type: 'website',
      images: [{ url: '/og.png', width: 1200, height: 630 }],
    },
  };
}

export default function DepartmentPage({ department }: { department: Department }) {
  return (
    <>
      <a className="skip" href="#main">
        דילוג לתוכן
      </a>

      <header className="site-header department-header">
        <div className="wrap header-row">
          <Link href="/" aria-label="GOO, לדף הבית">
            <Logo />
          </Link>
          <nav aria-label="ניווט בין המחלקות">
            {departments.map((item) => (
              <Link
                href={`/${item.slug}`}
                key={item.slug}
                aria-current={item.slug === department.slug ? 'page' : undefined}
              >
                {item.name.replace('GOO ', '')}
              </Link>
            ))}
          </nav>
          <Link className="btn btn-ink btn-small" href="/#departments">
            כל המחלקות
          </Link>
        </div>
      </header>

      <main id="main" className="department-page">
        <section className="department-hero">
          <div className="department-glow" aria-hidden="true" />
          <div className="wrap department-hero-inner">
            <p className="department-kicker">
              <span>{department.number}</span>
              {department.name}
            </p>
            <h1>{department.headline}</h1>
            <p>{department.subheadline}</p>
            <a className="btn btn-sun" href="#contact">
              {department.cta}
            </a>
          </div>
        </section>

        <section className="department-overview wrap" aria-label={`אודות ${department.name}`}>
          <article>
            <p className="eyebrow">מה זה</p>
            <h2>{department.tagline}</h2>
            <p>{department.what}</p>
          </article>
          <article>
            <p className="eyebrow">מה אנחנו עושים</p>
            <h2>מחברים ידע, מערכות ובקרה לתהליך אחד.</h2>
            <p>{department.does}</p>
          </article>
        </section>

        <section className="department-services">
          <div className="wrap">
            <div className="section-head">
              <h2>השירותים שלנו.</h2>
              <p>
                כל שירות מתחבר לעבודה האמיתית של העסק ונבנה כחלק ממהלך ברור, מדיד ומבוקר.
              </p>
            </div>
            <ul className="service-cards">
              {department.services.map((service, index) => (
                <li key={service.title}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="department-benefits">
          <div className="wrap department-benefits-inner">
            <div>
              <p className="eyebrow">מה מוביל את העבודה</p>
              <h2>מהרעיון לפעולה, צעד אחרי צעד.</h2>
            </div>
            <ul>
              {department.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="department-switcher wrap" aria-label="מחלקות נוספות">
          <div>
            <p className="eyebrow">חמש מחלקות, מטרה אחת</p>
            <h2>הכירו את שאר המחלקות.</h2>
          </div>
          <nav>
            {departments.map((item) => (
              <Link
                href={`/${item.slug}`}
                key={item.slug}
                aria-current={item.slug === department.slug ? 'page' : undefined}
              >
                <span>{item.number}</span>
                <strong>{item.name}</strong>
                <small>{item.tagline}</small>
              </Link>
            ))}
          </nav>
        </section>

        <section className="department-cta" id="contact">
          <div className="wrap">
            <p className="eyebrow">הצעד הבא</p>
            <h2>{department.cta}</h2>
            <p>ספרו לנו על האתגר. נתחיל בפעולה הקטנה והחשובה ביותר שאפשר לקדם כבר עכשיו.</p>
            <div className="actions">
              <Link className="btn btn-sun" href="/#contact">
                בואו נדבר
              </Link>
              <Link className="btn btn-white" href="/">
                חזרה לדף הבית
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <Logo />
        <p>{department.name} — משביחים עסקים, צעד אחרי צעד.</p>
        <p className="copy">© 2026 GOO</p>
      </footer>
    </>
  );
}
