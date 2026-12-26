import { Archivo } from "next/font/google";
import { DesignBar } from "@/shared/design-bar";
import { FaqList } from "@/shared/faq-list";
import { CONTACT, FAQS } from "@/content/gym";
import { Menu } from "./menu";
import { Hero } from "./hero";
import { Loading } from "./loading-bar";
import { Days } from "./days";
import { Rooms } from "./rooms";
import { Week } from "./week";
import { Plans } from "./plans";
import { Coaches } from "./coaches";
import { Slides } from "./slides";
import { Trial } from "./trial";
import { Footer } from "./footer";
import { Drift, Head } from "./parts";
import "./minimal.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export function MinimalSite({ gym }: { gym: string }) {
  return (
    <div className={`minimal ${archivo.variable}`}>
      <a className="skip" href="#main">Skip to content</a>
      <DesignBar slug="minimal" gym={gym} />
      <Menu gym={gym} />
      <main id="main">
        <Hero gym={gym} />
        <Loading />
        <Days />
        <Rooms />
        <Drift text={gym} />
        <Week />
        <Plans />
        <Coaches />
        <Slides />
        <section id="reviews" className="wrap mi-sec mi-grid mi-reviews">
          <Head lines={["Your Google", "reviews", "appear here"]} />
          <p>This space is connected to nothing yet. When your Google profile is live, it shows what members have written there, word for word.</p>
        </section>
        <Trial gym={gym} />
        <section id="faq" className="wrap mi-sec mi-grid mi-ask">
          <Head lines={["Questions"]} />
          <FaqList items={FAQS} className="mi-faq" ease="power4.inOut" duration={0.45} />
        </section>
        <section id="visit" className="wrap mi-visit">
          <h2 className="sr-only">Visit</h2>
          <p><b>Address</b>{CONTACT.address}</p>
          <p><b>Monday to Saturday</b>{CONTACT.weekdays}</p>
          <p><b>Sunday</b>{CONTACT.sunday}</p>
          <p><b>Phone and WhatsApp</b>{CONTACT.phone}</p>
        </section>
      </main>
      <Footer gym={gym} />
    </div>
  );
}
