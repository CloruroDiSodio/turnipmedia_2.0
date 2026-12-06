import type { ReactNode } from "react";
import './LegalPage.scss';

export const CONTACT_EMAIL = "den.moscon@gmail.com";

export const Mail = () => <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

// External links open in a new tab, like the ones on the contacts page; the
// hidden note says so in the page's language.
export const ExternalLink = ({href, children, newTab}: {href: string; children: string; newTab: string}) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="visually-hidden"> ({newTab})</span>
    </a>
);

interface Notice {
    heading: string;
    updated: string;
    children: ReactNode;
}

interface LegalPageProps {
    title: string;
    english: Notice;
    italian: Notice;
}

// A notice in English and Italian on one page (privacy, accessibility): a
// language switch under the title, then one card per language. The Italian
// card is marked lang="it" so screen readers switch pronunciation.
const LegalPage = ({title, english, italian}: LegalPageProps) => {
    const notices = [
        {id: "english", lang: undefined, label: "Last updated", ...english},
        {id: "italiano", lang: "it", label: "Ultimo aggiornamento", ...italian},
    ];

    return (
        <div className="legal-page">
            <header className="legal-page__header">
                <h1 className="legal-page__title">{title}</h1>
                <nav aria-label="Language">
                    <ul className="legal-page__languages">
                        <li><a href="#english">English</a></li>
                        <li><a href="#italiano" hrefLang="it" lang="it">Italiano</a></li>
                    </ul>
                </nav>
            </header>

            {notices.map(({id, lang, label, heading, updated, children}) => (
                <section key={id} id={id} className="legal-page__notice" lang={lang} aria-labelledby={`${id}-title`}>
                    <h2 id={`${id}-title`} className="legal-page__language-title">{heading}</h2>
                    <p className="legal-page__updated">{label}: {updated}</p>
                    {children}
                </section>
            ))}
        </div>
    );
};

export default LegalPage;
