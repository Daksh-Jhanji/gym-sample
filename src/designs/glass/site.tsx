import { Onest } from "next/font/google";
import { DesignBar } from "@/shared/design-bar";
import { FaqList } from "@/shared/faq-list";
import { CONTACT, DISCLAIMER, FAQS } from "@/content/gym";
import { Room } from "./room";
import { Nav } from "./nav";
import { Hero } from "./hero";
import { Training } from "./training";
import { Timetable } from "./timetable";
import { Bmi } from "./bmi";
import { Coaches } from "./coaches";
import { Plans } from "./plans";
import { Tour } from "./tour";
import { Trial } from "./trial";
import { Footer } from "./footer";
import { Panel, PointerLight, Title } from "./panel";
import "./glass.css";

const onest = Onest({ subsets: ["latin"], variable: "--font-onest" });

export function GlassSite({ gym }: { gym: string }) {
  return (
    <div className={`glass ${onest.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <DesignBar slug="glass" gym={gym} />
      <Room />
      <PointerLight />
      <Nav gym={gym} />
      <main id="main">
        <Hero gym={gym} />
        <Training />
        <Timetable />
        <Bmi />
        <Coaches />
        <Plans />
        <Tour />
        <section className="wrap gl-sec" id="reviews">
          <Panel className="gl-reviews">
            <div>
              <Title>Your Google reviews appear here</Title>
              <p>Once your Google profile is live, this wall shows what members write about you, in their own words. We will never fill it with made-up ones.</p>
            </div>
            <div className="gl-slips" aria-hidden="true">
              <span /><span /><span />
            </div>
          </Panel>
        </section>
        <section className="wrap gl-sec gl-faq" id="faq">
          <Title>Good to know</Title>
          <Panel><FaqList items={FAQS} className="gl-faqs" /></Panel>
        </section>
        <Trial gym={gym} />
        <section className="wrap gl-sec" id="visit">
          <Panel className="gl-visit">
            <Title>Come and see it</Title>
            <dl>
              <div><dt>Address</dt><dd>{CONTACT.address}</dd></div>
              <div><dt>Phone and WhatsApp</dt><dd>{CONTACT.phone}</dd></div>
              <div><dt>Monday to Saturday</dt><dd>{CONTACT.weekdays}</dd></div>
              <div><dt>Sunday</dt><dd>{CONTACT.sunday}</dd></div>
            </dl>
          </Panel>
        </section>
      </main>
      <Footer gym={gym} note={DISCLAIMER} />
    </div>
  );
}
