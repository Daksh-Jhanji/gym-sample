import { Bodoni_Moda, Jost } from "next/font/google";
import { DesignBar } from "@/shared/design-bar";
import { FaqList } from "@/shared/faq-list";
import { CONTACT, FAQS } from "@/content/gym";
import { Menu } from "./menu";
import { Doorway } from "./doorway";
import { About } from "./about";
import { House } from "./house";
import { Coaches } from "./coaches";
import { Week } from "./week";
import { Membership } from "./membership";
import { Gallery } from "./gallery";
import { Letter } from "./letter";
import { Footer } from "./footer";
import { Curtain, Heading, Rule } from "./parts";
import "./classy.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], axes: ["opsz"], variable: "--font-bodoni" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

export function ClassySite({ gym }: { gym: string }) {
  return (
    <div className={`classy ${bodoni.variable} ${jost.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <DesignBar slug="classy" gym={gym} />
      <Menu gym={gym} />
      <main id="main">
        <Doorway gym={gym} />
        <About />
        <House />
        <Coaches />
        <Curtain from="dark" to="blush" id="week"><Week /></Curtain>
        <Curtain from="blush" to="ox" id="membership"><Membership /></Curtain>
        <Gallery />
        <Curtain from="dark" to="blush" id="reviews">
          <div className="wrap cl-reviews">
            <Heading>Your Google reviews appear here</Heading>
            <p>When your Google profile is live, we place your members&apos; own words in this space. Until then it stays empty, because a made-up review helps nobody.</p>
            <div aria-hidden="true"><Rule /><Rule /><Rule /></div>
          </div>
        </Curtain>
        <section className="cl-blush cl-sec" id="visit"><Letter gym={gym} /></section>
        <Curtain from="blush" to="ox" id="questions">
          <div className="wrap cl-two">
            <Heading>Questions we are often asked</Heading>
            <FaqList items={FAQS} className="cl-rows cl-faq" ease="power2.inOut" duration={0.8} />
          </div>
        </Curtain>
        <section className="cl-dark cl-sec" id="find">
          <div className="wrap">
            <Heading>Where to find us</Heading>
            <Rule />
            <div className="cl-find">
              <div><h3>Address</h3><p>{CONTACT.address}</p><p>Parking behind the building</p></div>
              <div><h3>Hours</h3><p>Monday to Saturday, {CONTACT.weekdays}</p><p>Sunday, {CONTACT.sunday}</p></div>
              <div><h3>Speak to us</h3><p>{CONTACT.phone}</p><p>WhatsApp is quickest</p></div>
            </div>
          </div>
        </section>
      </main>
      <Footer gym={gym} />
    </div>
  );
}
