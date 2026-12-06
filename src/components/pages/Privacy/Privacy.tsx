import './Privacy.scss';

const EMAIL = "den.moscon@gmail.com";
const UPDATED = {en: "6 December 2026", it: "6 dicembre 2026"};
const NETLIFY_PRIVACY = "https://www.netlify.com/privacy/";
const GARANTE = "https://www.garanteprivacy.it/";

// External links open in a new tab, like the ones on the contacts page.
const ExternalLink = ({href, children, newTab}: {href: string; children: string; newTab: string}) => (
    <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="visually-hidden"> ({newTab})</span>
    </a>
);

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

// The privacy notice (GDPR art. 13) in English and Italian on one page. The
// site sets no cookies and runs no analytics: the only personal data are the
// hosting provider's request logs and any email a visitor chooses to send.
// Keep both languages in step when anything here changes.
const Privacy = () => {
    return (
        <div className="privacy">
            <header className="privacy__header">
                <h1 className="privacy__title">Privacy</h1>
                <nav aria-label="Language">
                    <ul className="privacy__languages">
                        <li><a href="#english">English</a></li>
                        <li><a href="#italiano" hrefLang="it" lang="it">Italiano</a></li>
                    </ul>
                </nav>
            </header>

            <section id="english" className="privacy__notice" aria-labelledby="english-title">
                <h2 id="english-title" className="privacy__language-title">Privacy notice</h2>
                <p className="privacy__updated">Last updated: {UPDATED.en}</p>
                <p>
                    In short: this site sets no cookies, runs no analytics or ads, and I don&apos;t
                    store anything about you. The only personal data involved are the technical logs
                    kept by the hosting provider, and your email if you decide to write to me.
                </p>

                <h3>Who is responsible</h3>
                <p>
                    The data controller is Denise Moscon. For anything about your data, write
                    to <Mail />.
                </p>

                <h3>Hosting and technical logs</h3>
                <p>
                    The site is hosted by Netlify, Inc. (USA). To deliver the pages and keep the
                    service secure, Netlify automatically records each request: IP address, date and
                    time, the page requested, the referring page and your browser&apos;s user agent.
                    Netlify processes these data on my behalf and keeps them for a limited time under
                    its own policy; I don&apos;t use them to identify or profile anyone. The legal basis
                    is my legitimate interest in running a secure website (GDPR art. 6(1)(f)).
                </p>
                <p>
                    Because Netlify is based in the United States, these data may be transferred
                    outside the EU, with the safeguards required by the GDPR that Netlify provides.
                    Details are in{" "}
                    <ExternalLink href={NETLIFY_PRIVACY} newTab="opens in a new tab">Netlify&apos;s privacy policy</ExternalLink>.
                </p>

                <h3>Settings saved in your browser</h3>
                <p>
                    Two features remember your choices using your browser&apos;s local storage: the
                    background setting (moving, still or hidden) and, on the Goat Companion page,
                    your goat&apos;s name and stats. These stay on your device, are never sent to me
                    or anyone else, and are not cookies. You can delete them at any time by clearing
                    this site&apos;s data in your browser.
                </p>

                <h3>Fonts and other resources</h3>
                <p>
                    Fonts, images and scripts are all served from this site: your browser does not
                    contact Google Fonts, CDNs or other third parties when you visit.
                </p>

                <h3>If you email me</h3>
                <p>
                    If you write to me, I use your address and your message only to reply, and keep
                    them only as long as the conversation needs. My mailbox is hosted by Google
                    (Gmail).
                </p>

                <h3>Links to other sites</h3>
                <p>
                    This site links to GitHub, LinkedIn, CodePen, Ko-fi and to projects hosted
                    elsewhere. They are plain links, not embeds: those sites receive data only if you
                    follow a link, and their own privacy policies apply.
                </p>

                <h3>Your rights</h3>
                <p>
                    You can ask to access, correct or delete your personal data, to restrict or
                    object to its processing, and to receive it in a portable format (GDPR arts.
                    15–21), by writing to <Mail />. Note that I cannot link the hosting logs to a
                    specific person unless you give me details that allow it. You can also lodge a
                    complaint with a data protection authority: in Italy, the{" "}
                    <ExternalLink href={GARANTE} newTab="opens in a new tab">Garante per la protezione dei dati personali</ExternalLink>.
                </p>

                <h3>Changes</h3>
                <p>
                    If the site starts handling data differently, this page will be updated and the
                    date above will change.
                </p>
            </section>

            <section id="italiano" className="privacy__notice" lang="it" aria-labelledby="italiano-title">
                <h2 id="italiano-title" className="privacy__language-title">Informativa privacy</h2>
                <p className="privacy__updated">Ultimo aggiornamento: {UPDATED.it}</p>
                <p>
                    In breve: questo sito non usa cookie, non ha sistemi di analisi o pubblicità e io
                    non salvo nulla su di te. Gli unici dati personali coinvolti sono i log tecnici
                    del fornitore di hosting e la tua email, se decidi di scrivermi.
                </p>

                <h3>Titolare del trattamento</h3>
                <p>
                    La titolare del trattamento è Denise Moscon. Per qualsiasi richiesta sui tuoi dati
                    scrivi a <Mail />.
                </p>

                <h3>Hosting e log tecnici</h3>
                <p>
                    Il sito è ospitato da Netlify, Inc. (USA). Per servire le pagine e mantenere il
                    servizio sicuro, Netlify registra automaticamente ogni richiesta: indirizzo IP,
                    data e ora, pagina richiesta, pagina di provenienza e user agent del browser.
                    Netlify tratta questi dati per mio conto e li conserva per un periodo limitato
                    secondo le proprie regole; io non li uso per identificare o profilare nessuno. La
                    base giuridica è il mio legittimo interesse a gestire un sito sicuro (art. 6,
                    par. 1, lett. f GDPR).
                </p>
                <p>
                    Poiché Netlify ha sede negli Stati Uniti, questi dati possono essere trasferiti
                    fuori dall&apos;UE, con le garanzie richieste dal GDPR fornite da Netlify. I
                    dettagli sono nella{" "}
                    <ExternalLink href={NETLIFY_PRIVACY} newTab="si apre in una nuova scheda">privacy policy di Netlify</ExternalLink>.
                </p>

                <h3>Impostazioni salvate nel browser</h3>
                <p>
                    Due funzioni ricordano le tue scelte usando lo spazio di archiviazione locale del
                    browser (local storage): l&apos;impostazione dello sfondo (in movimento, fermo o
                    nascosto) e, nella pagina Goat Companion, il nome e le statistiche della tua
                    capra. Restano sul tuo dispositivo, non vengono mai inviate a me né ad altri e non
                    sono cookie. Puoi cancellarle in qualsiasi momento eliminando i dati di questo sito
                    dal browser.
                </p>

                <h3>Font e altre risorse</h3>
                <p>
                    Font, immagini e script sono tutti serviti da questo sito: durante la visita il
                    tuo browser non contatta Google Fonts, CDN o altre terze parti.
                </p>

                <h3>Se mi scrivi</h3>
                <p>
                    Se mi scrivi, uso il tuo indirizzo e il tuo messaggio solo per risponderti e li
                    conservo solo per il tempo necessario alla conversazione. La mia casella di posta
                    è gestita da Google (Gmail).
                </p>

                <h3>Link ad altri siti</h3>
                <p>
                    Il sito contiene link a GitHub, LinkedIn, CodePen, Ko-fi e a progetti ospitati
                    altrove. Sono semplici link, non contenuti incorporati: quei siti ricevono dati
                    solo se segui un link, e si applicano le loro privacy policy.
                </p>

                <h3>I tuoi diritti</h3>
                <p>
                    Puoi chiedere di accedere ai tuoi dati personali, rettificarli o cancellarli,
                    limitarne il trattamento od opporti, e riceverli in un formato portabile (artt.
                    15–21 GDPR), scrivendo a <Mail />. Tieni presente che non posso collegare i log
                    dell&apos;hosting a una persona specifica, a meno che tu non mi fornisca elementi
                    che lo permettano. Puoi anche proporre reclamo al{" "}
                    <ExternalLink href={GARANTE} newTab="si apre in una nuova scheda">Garante per la protezione dei dati personali</ExternalLink>.
                </p>

                <h3>Modifiche</h3>
                <p>
                    Se il sito inizierà a trattare i dati in modo diverso, questa pagina verrà
                    aggiornata e la data qui sopra cambierà.
                </p>
            </section>
        </div>
    );
};

export default Privacy;
