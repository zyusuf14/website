import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p className="heroTag">
          <br />
          <br />
          <br />
          EVENT MANAGEMENT • EVENT WEBSITES • RSVP
        </p>

        <h1 className="heroTitle">
          Everything your
          <br />
          <span>event needs.</span>
        </h1>

        <p className="heroDescription">
          eventstack creates elegant event websites and digital experiences
          that simplify planning, manage guests, and leave a lasting
          impression.
        </p>

        <div className="heroButtons">
          <Link href="/contact" className="primaryButton">
            Get Started
          </Link>

          <Link href="/services" className="secondaryButton">
            Our Services
          </Link>
        </div>
      </section>

      <section className="about">
        <div className="aboutLeft">
          <p className="sectionTag">ABOUT EVENTSTACK</p>

          <h2>
            We create seamless digital experiences for unforgettable events.
          </h2>
        </div>

        <div className="aboutRight">
          <p>
            From bespoke event websites and online RSVPs to guest management
            and event-day communications, Eventstack brings everything
            together in one beautifully designed platform.
          </p>

          <p>
            Whether you&apos;re hosting a corporate awards evening, charity
            event, or a wedding, we make every interaction effortless for both
            organisers and guests.
          </p>
        </div>
      </section>

      <section className="features">
        <div className="featureCard">
          <h2>Event Websites</h2>

          <p>
            Beautiful, bespoke websites designed around your event and your
            brand.
          </p>
        </div>

        <div className="featureCard">
          <h2>Guest Management</h2>

          <p>
            Seating, RSVPs, and guest communication all managed in one place.
          </p>
        </div>

        <div className="featureCard">
          <h2>Seamless Experience</h2>

          <p>
            We take care of the details so you can focus on enjoying an
            unforgettable event.
          </p>
        </div>
      </section>

      <section className="lookbook">
        <p className="sectionTag">OUR LOOKBOOK</p>

        <h2>
          Discover a collection of beautifully crafted event websites.
        </h2>

        <p className="lookbookIntro">
          Every event is unique. Explore a selection of websites we&apos;ve
          designed to inspire your next event.
        </p>

        <div className="lookbookGrid">
  <div className="lookbookCard">
    <div className="preview">
      <Image
        src="/lookbook/wedding1.jpg"
        alt="Aamenah and M. Zaid wedding website"
        fill
        className="previewImage"
      />
    </div>

    <h3>Aamenah &amp; M. Zaid&apos;s Wedding</h3>
  </div>

  <div className="lookbookCard">
    <div className="preview">
      <Image
        src="/lookbook/charity.PNG"
        alt="Annual charity event website"
        fill
        className="previewImage"
      />
    </div>

    <h3>Annual Charity Event</h3>
  </div>

  <div className="lookbookCard">
    <div className="preview">
      <Image
        src="/lookbook/wedding2.jpg"
        alt="Jack and Tasha civil ceremony website"
        fill
        className="previewImage"
      />
    </div>

    <h3>Jack &amp; Tasha&apos;s Civil Ceremony</h3>
  </div>
</div>
      </section>
    </main>
  );
}