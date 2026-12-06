import LegalPage, { ExternalLink, Mail } from '../../templates/LegalPage/LegalPage';

const WCAG = "https://www.w3.org/TR/WCAG22/";

// The accessibility statement in English and Italian. Everything listed as
// "in place" is backed by the code (see the Accessibility section of the
// README); when a known limitation is fixed, or a new one appears, update
// both languages and the date.
const Accessibility = () => (
    <LegalPage
        title="Accessibility"
        english={{
            heading: "Accessibility statement",
            updated: "6 December 2026",
            children: <>
                <p>
                    I want this site to work for everyone, whatever device, browser or assistive
                    technology you use. It aims to meet the{" "}
                    <ExternalLink href={WCAG} newTab="opens in a new tab">Web Content Accessibility Guidelines (WCAG) 2.2</ExternalLink>{" "}
                    at level AA.
                </p>

                <h3>Conformance status</h3>
                <p>
                    The site is partially conformant with WCAG 2.2 AA: most of it meets the
                    standard, but some content does not yet fully do so (see the known limitations
                    below).
                </p>

                <h3>What is in place</h3>
                <ul>
                    <li>
                        Every page can be used with the keyboard alone, with a visible focus
                        indicator; pages with the main menu start with a &ldquo;Skip to main
                        content&rdquo; link.
                    </li>
                    <li>
                        Pages have one main heading, a clear heading structure and labelled
                        landmarks, and every icon-only button or link has a text name.
                    </li>
                    <li>Text meets a contrast ratio of at least 4.5:1, and icons and controls at least 3:1.</li>
                    <li>
                        The animated background can be paused or hidden with the controls in the
                        bottom-right corner, and it stops on its own if your device asks for
                        reduced motion. Animations and transitions are cut short in that case too.
                    </li>
                    <li>
                        On the Goat Companion page, the goat&apos;s wandering can be switched off,
                        sound is off until you turn it on, keyboard shortcuts only work once you
                        are inside the game, and what happens is announced to screen readers.
                    </li>
                    <li>Content in Italian is marked as such, so screen readers pronounce it correctly.</li>
                    <li>The layout adapts to small screens.</li>
                </ul>

                <h3>Known limitations</h3>
                <ul>
                    <li>
                        The Appetta soundboard, a private gift page, plays short audio clips that
                        have no text transcript.
                    </li>
                    <li>
                        The site uses a pixel-style typeface, which some people may find harder to
                        read than a standard font.
                    </li>
                    <li>
                        Linked sites (GitHub, LinkedIn, CodePen, Instagram, Ko-fi and projects hosted
                        elsewhere) are outside my control and have their own accessibility.
                    </li>
                </ul>

                <h3>How it is tested</h3>
                <p>
                    Every page is checked with automated accessibility tests (axe) on each build.
                    Automated tests catch only part of the possible issues, and the site has not
                    been audited by an independent expert.
                </p>

                <h3>Technologies</h3>
                <p>
                    The site relies on HTML, CSS, JavaScript and WAI-ARIA, and is designed to
                    work with current browsers and assistive technologies.
                </p>

                <h3>Feedback</h3>
                <p>
                    If something on this site is hard to use, or you need any content in another
                    format, write to <Mail />. Tell me which page and what went wrong, and I will
                    do my best to fix it or to get you the content another way.
                </p>
            </>,
        }}
        italian={{
            heading: "Dichiarazione di accessibilità",
            updated: "6 dicembre 2026",
            children: <>
                <p>
                    Voglio che questo sito funzioni per tutti, qualunque dispositivo, browser o
                    tecnologia assistiva tu usi. L&apos;obiettivo è rispettare le{" "}
                    <ExternalLink href={WCAG} newTab="si apre in una nuova scheda">Linee guida per l&apos;accessibilità dei contenuti web (WCAG) 2.2</ExternalLink>{" "}
                    al livello AA.
                </p>

                <h3>Stato di conformità</h3>
                <p>
                    Il sito è parzialmente conforme alle WCAG 2.2 AA: la maggior parte rispetta lo
                    standard, ma alcuni contenuti non lo rispettano ancora del tutto (vedi i limiti
                    noti più sotto).
                </p>

                <h3>Cosa è già presente</h3>
                <ul>
                    <li>
                        Ogni pagina si può usare solo con la tastiera, con un indicatore di focus
                        visibile; le pagine con il menu principale iniziano con un link
                        &ldquo;Skip to main content&rdquo; per saltarlo.
                    </li>
                    <li>
                        Le pagine hanno un solo titolo principale, una struttura dei titoli chiara
                        e regioni etichettate, e ogni pulsante o link fatto solo di icone ha un
                        nome testuale.
                    </li>
                    <li>
                        Il testo ha un rapporto di contrasto di almeno 4,5:1, icone e controlli di
                        almeno 3:1.
                    </li>
                    <li>
                        Lo sfondo animato si può mettere in pausa o nascondere con i controlli in
                        basso a destra, e si ferma da solo se il dispositivo chiede di ridurre il
                        movimento. In quel caso anche animazioni e transizioni vengono accorciate.
                    </li>
                    <li>
                        Nella pagina Goat Companion si può fermare il vagare della capra, il suono
                        è spento finché non lo attivi, le scorciatoie da tastiera funzionano solo
                        quando sei dentro il gioco e quello che succede viene annunciato agli
                        screen reader.
                    </li>
                    <li>
                        I contenuti in italiano sono marcati come tali, così gli screen reader li
                        pronunciano correttamente.
                    </li>
                    <li>Il layout si adatta agli schermi piccoli.</li>
                </ul>

                <h3>Limiti noti</h3>
                <ul>
                    <li>
                        La soundboard Appetta, una pagina regalo privata, riproduce brevi clip
                        audio senza trascrizione testuale.
                    </li>
                    <li>
                        Il sito usa un carattere in stile pixel, che alcune persone potrebbero
                        trovare meno leggibile di un font standard.
                    </li>
                    <li>
                        I siti collegati (GitHub, LinkedIn, CodePen, Instagram, Ko-fi e progetti ospitati
                        altrove) non dipendono da me e hanno un proprio livello di accessibilità.
                    </li>
                </ul>

                <h3>Come viene verificato</h3>
                <p>
                    Ogni pagina viene controllata con test di accessibilità automatici (axe) a ogni
                    build. I test automatici individuano solo una parte dei possibili problemi, e il
                    sito non è stato verificato da un esperto indipendente.
                </p>

                <h3>Tecnologie</h3>
                <p>
                    Il sito si basa su HTML, CSS, JavaScript e WAI-ARIA, ed è pensato per
                    funzionare con i browser e le tecnologie assistive attuali.
                </p>

                <h3>Segnalazioni</h3>
                <p>
                    Se qualcosa su questo sito è difficile da usare, o ti serve un contenuto in un
                    altro formato, scrivi a <Mail />. Dimmi quale pagina e cosa non ha funzionato:
                    farò il possibile per sistemarlo o per farti avere il contenuto in un altro
                    modo.
                </p>
            </>,
        }}
    />
);

export default Accessibility;
