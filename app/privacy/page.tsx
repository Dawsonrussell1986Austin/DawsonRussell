import { Header, Footer } from "@/components/field-notes/Chrome";
export const metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };
export default function Privacy() {
  return (
    <div className="field-site">
      <div className="fn-shell">
        <Header />
        <main className="article">
          <p className="eyebrow">Field Notes</p>
          <h1>Privacy</h1>
          <p>
            If you subscribe to Field Notes, your email address is used to send
            the newsletter through Kit. You can unsubscribe using the link in
            each newsletter.
          </p>
          <p>
            If you sign up for the free live training through a Facebook or
            Instagram form, the name, email address, phone number and answers
            you submit are used to send your training link, reminders and
            related follow-up by email and text. Message and data rates may
            apply. Reply STOP to any text to opt out, or use the unsubscribe
            link in any email.
          </p>
          <p>
            This site uses Google Analytics to understand visits and website
            usage. Embedded films are delivered through Mux, and fonts are
            loaded from Google Fonts. Those services receive the technical
            information needed to provide their services.
          </p>
          <p>
            To see which pages people use, I measure visits, time active on the page,
            scrolling and actions such as link clicks or video plays. The site stores
            a random browser ID that rotates each day and a visit ID that resets after
            30 minutes of inactivity. My analytics service at makestuffwithai.com
            records the site, public page path, referring domain or campaign source,
            and these activity signals. It leaves out form answers and email
            addresses. Raw traffic records expire after about 90 days.
          </p>
          <p>
            This measurement respects Do Not Track and Global Privacy Control. You can
            also switch it off for this site on this browser.
          </p>
          <button className="text-link" data-analytics-toggle="" type="button">
            Audience measurement preferences
          </button>
          <p>
            Questions about your subscription or personal information? Contact{" "}
            <a className="text-link" href="mailto:dawson@dawsonrussell.com">
              dawson@dawsonrussell.com
            </a>
            .
          </p>
        </main>
        <Footer />
      </div>
    </div>
  );
}
