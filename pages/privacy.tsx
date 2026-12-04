import Head from "next/head";
import { site } from "@/lib/data";

/* Static, no client runtime, like the home page. */
export const config = { unstable_runtimeJS: false };

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy notice: Adarsh Gorremuchu</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="description" content="What this site collects, why, who processes it and how to have it deleted." />
        <link rel="canonical" href="https://www.adarshgorremuchu.com/privacy/" />
      </Head>

      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="/">{site.name}</a>
          <div className="nav__actions">
            <a className="btn btn--primary" href="/#contact-form">{site.mainAction}</a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="section legal" aria-labelledby="privacy-h">
          <div className="wrap">
            <div className="legal__body">
              <h1 id="privacy-h">Privacy notice</h1>
              <p className="legal__date">Last updated December 2026</p>

              <h2>What this site collects</h2>
              <p>Only what you type into the contact form: your name, your email address and your message. Nothing is collected when you simply read the site.</p>

              <h2>Why</h2>
              <p>To read your message and reply to you about a role or a project. It is not used for marketing, not sold and not shared with anyone else.</p>

              <h2>Who processes it</h2>
              <p>The form is delivered by <a href="https://formspree.io/legal/privacy-policy">Formspree</a>, a form processing service, which forwards your message to my inbox and keeps a copy under its own privacy policy. The site is hosted by <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, which keeps standard server logs, such as IP addresses, for security and reliability.</p>

              <h2>Cookies and tracking</h2>
              <p>None. The site sets no cookies, runs no analytics and loads no third party trackers. Fonts, images and scripts are all served from this domain. If you pause the background motion, that choice is kept in your own browser&apos;s storage and never sent anywhere.</p>

              <h2>How long it is kept</h2>
              <p>Messages are kept only as long as the conversation they belong to, and deleted on request.</p>

              <h2>Your choices</h2>
              <p>To see, correct or delete anything you have sent, write through the <a href="/#contact-form">contact form</a> and say what you would like done. I will act on it within 30 days.</p>

              <p className="legal__back"><a className="link" href="/">Back to the portfolio</a></p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" aria-label="Footer">
        <div className="wrap">
          <div className="closing__links">
            <div className="footer__legal">
              <span>&copy; 2026 {site.name}</span>
              <span>Product names and logos are trademarks of their owners.</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
