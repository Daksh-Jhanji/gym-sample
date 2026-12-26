import { Bowlby_One, DM_Sans } from "next/font/google";
import { DesignBar } from "@/shared/design-bar";
import { FaqList } from "@/shared/faq-list";
import { CONTACT, FAQS, TRAINERS } from "@/content/gym";
import { Menu } from "./menu";
import { Hero } from "./hero";
import { Marquee } from "./marquee";
import { Goals } from "./goals";
import { About } from "./about";
import { Kit } from "./kit";
import { Classes } from "./classes";
import { Price } from "./price";
import { Stickers } from "./stickers";
import { Join } from "./join";
import { Footer } from "./footer";
import { Traveler } from "./traveler";
import { Section, Slam } from "./parts";
import "./bold.css";

const bowlby = Bowlby_One({ subsets: ["latin"], weight: "400", variable: "--font-bowlby" });
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

const CREW_LINES = ["Teaches you to lift. Will count your reps slowly.", "Yoga at 7, Zumba at 7. Different kinds of 7.", "Boxing and circuits. Holds the pads, takes the hits."];

export function BoldSite({ gym }: { gym: string }) {
  return (
    <div className={`bold ${bowlby.variable} ${dm.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <DesignBar slug="bold" gym={gym} />
      <Menu gym={gym} />
      <main id="main">
        <Hero gym={gym} />
        <Marquee gym={gym} />
        <Goals />
        <About gym={gym} />
        <Kit />
        <Classes />
        <Price />
        <Section id="crew" color="sky" from="yellow" title="Meet the crew" slot={{ rot: 1500, dir: "left" }}>
          <div className="bd-crew">
            {TRAINERS.map((t, i) => (
              <article key={t.name} className="bd-box" data-pop>
                <span className="bd-letter" aria-hidden="true">{t.name[0]}</span>
                <div><h3>{t.name}</h3><p><b>{t.focus}</b></p><p>{CREW_LINES[i]}</p></div>
              </article>
            ))}
          </div>
        </Section>
        <Stickers />
        <Section id="faq" color="yellow" from="pink" title="Things people ask" slot={{ rot: 1890, dir: "right" }}>
          <FaqList items={FAQS} className="bd-faq" ease="back.out(1.4)" duration={0.45} />
        </Section>
        <section id="reviews" className="bd-reviews">
          <div className="wrap">
            <div className="bd-bubble-big">
              <Slam>Your Google reviews appear here</Slam>
              <p>Real words from real members, straight from your Google profile. We left it blank on purpose. No fake fans.</p>
            </div>
          </div>
        </section>
        <Join gym={gym} />
        <section id="find" className="bd-find">
          <div className="wrap">
            <Slam>Find us</Slam>
            <div>
              <div><h3>Where</h3><p>{CONTACT.address}. Look for the giant pink dumbbell.</p></div>
              <div><h3>When</h3><p>Monday to Saturday, {CONTACT.weekdays}. Sunday, {CONTACT.sunday}.</p></div>
              <div><h3>Call or text</h3><p>{CONTACT.phone}. A person replies.</p></div>
            </div>
          </div>
        </section>
      </main>
      <Footer gym={gym} />
      <Traveler />
    </div>
  );
}
