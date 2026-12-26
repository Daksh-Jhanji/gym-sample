import { Instrument_Sans, Unbounded } from "next/font/google";
import { DesignBar } from "@/shared/design-bar";
import { FaqList } from "@/shared/faq-list";
import { CONTACT, FAQS } from "@/content/gym";
import { Menu } from "./menu";
import { Stage } from "./stage";
import { Opening } from "./opening";
import { Chapters } from "./chapters";
import { Gallery } from "./gallery";
import { Builder } from "./builder";
import { Coaches } from "./coaches";
import { Credits } from "./credits";
import { Plans } from "./plans";
import { Trial } from "./trial";
import { Footer } from "./footer";
import { Frame, Lit, Progress, Title } from "./parts";
import "./cinematic.css";

const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded" });
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

export function CinematicSite({ gym }: { gym: string }) {
  return (
    <div className={`cinematic ${unbounded.variable} ${instrument.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <DesignBar slug="cinematic" gym={gym} />
      <Progress />
      <Menu gym={gym} />
      <Stage />
      <main id="main">
        <Opening gym={gym} />
        <section id="about" className="ci-pearl-bg ci-about"><div className="wrap">
          <Lit>{`${gym} is one large room with good light, heavy things to lift and three coaches who will remember what you did last week.`}</Lit>
          <p>We open at 5:30 in the morning and close at 10:30 at night. Come before work, after work, or in the quiet hours between.</p>
        </div></section>
        <Chapters />
        <Gallery />
        <Frame id="builder" tone="pearl"><Builder /></Frame>
        <Frame id="coaches" tone="dark"><Coaches /></Frame>
        <Frame id="classes" tone="dark"><Credits /></Frame>
        <Frame id="plans" tone="pearl"><Plans /></Frame>
        <section id="reviews" className="ci-sec ci-dark ci-reviews"><div className="wrap">
          <Lit as="h2">Your Google reviews appear here</Lit>
          <p>When your Google profile is live, your members&apos; own words play in this scene. We never write them for you.</p>
        </div></section>
        <section id="faq" className="ci-sec ci-dark"><div className="wrap ci-faq-grid"><Title>Before you ask</Title><FaqList items={FAQS} className="ci-faq" ease="expo.inOut" duration={0.6} /></div></section>
        <Trial gym={gym} />
        <Frame id="visit" tone="pearl" className="ci-visit"><div className="wrap">
          <Title>Find the door</Title>
          <dl>
            <div><dt>Address</dt><dd>{CONTACT.address}</dd></div>
            <div><dt>Monday to Saturday</dt><dd>{CONTACT.weekdays}</dd></div>
            <div><dt>Sunday</dt><dd>{CONTACT.sunday}</dd></div>
            <div><dt>Phone and WhatsApp</dt><dd>{CONTACT.phone}</dd></div>
          </dl>
        </div></Frame>
      </main>
      <Footer gym={gym} />
    </div>
  );
}
