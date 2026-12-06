import TextLink from "../../atoms/TextLink/TextLink";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL } from "../../../app/seo";
import Portrait from "../../atoms/Portrait/Portrait";
import './Home.scss';

// schema.org data for search engines: the site is the profile page of one
// person, Denise Moscon, and the profiles listed in `sameAs` are hers too.
// This is how a search for her name can link the site, the portrait and the
// profiles elsewhere. Keep it in step with the resume and the contacts page.
const PERSON_ID = `${SITE_URL}/#person`;

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: "en",
            publisher: { "@id": PERSON_ID },
        },
        {
            "@type": "ProfilePage",
            "@id": `${SITE_URL}/#profile`,
            url: `${SITE_URL}/`,
            name: "Denise Moscon | Senior Frontend Engineer",
            isPartOf: { "@id": `${SITE_URL}/#website` },
            mainEntity: { "@id": PERSON_ID },
        },
        {
            "@type": "Person",
            "@id": PERSON_ID,
            name: SITE_NAME,
            givenName: "Denise",
            familyName: "Moscon",
            jobTitle: "Senior Frontend Engineer",
            description: HOME_DESCRIPTION,
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/home/portrait.webp`,
            worksFor: { "@type": "Organization", name: "TrueLayer", url: "https://truelayer.com/" },
            workLocation: { "@type": "Place", name: "Milan, Italy" },
            knowsAbout: [
                "Frontend development",
                "React",
                "Next.js",
                "TypeScript",
                "Design systems",
                "Headless CMS",
                "Web accessibility",
                "Illustration",
            ],
            knowsLanguage: ["it", "en"],
            sameAs: [
                "https://github.com/CloruroDiSodio",
                "https://www.linkedin.com/in/denisemoscon/",
                "https://codepen.io/pineappleSyrup/",
                "https://www.instagram.com/disegnetti.salati",
                "https://ko-fi.com/turnipmedia",
            ],
        },
    ],
};

const Home = () => {
    return (
        <div className="home" >
            <script
                type="application/ld+json"
                // Static data, but escape "<" anyway so the JSON can never
                // close the <script> element early.
                dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, "\\u003c")}}
            />
            <div className="home__intro">
                <h1 className="home__hi">Hi! :)</h1>
                <p className="h4">I'm Denise Moscon, nice to meet you!</p>
                <p className="home__role">Senior frontend engineer, based near Milan.</p>
                <ul className="home__facts">
                    <li>I write code.</li>
                    <li>I read books.</li>
                    <li>I drink tea.</li>
                    <li>I do stuff.</li>
                </ul>
                <nav className="home__links" aria-label="Get to know me">
                    <TextLink variant="action" href="/showcase">See my work</TextLink>
                    <TextLink variant="action" href="/resume">Read my resume</TextLink>
                    <TextLink variant="action" href="/contacts">Say hi</TextLink>
                </nav>
            </div>
            <Portrait />
        </div>
    )
}

export default Home