import Link from "next/link";
import {
  Palette,
  MapPin,
  UtensilsCrossed,
  CalendarDays,
  Search,
  Images,
  ClipboardCheck,
  Gift,
  LockKeyhole,
  Globe2,
  Smartphone,
  Plus,
} from "lucide-react";

const services = [
  {
    title: "Bespoke Website Design",
    description:
      "A fully customised website designed around your event’s colours, style and atmosphere.",
    icon: Palette,
  },
  {
    title: "Venue Information",
    description:
      "Share the venue address, useful guest information and a direct Google Maps link.",
    icon: MapPin,
  },
  {
    title: "Menu Page",
    description:
      "Present starters, mains, desserts and drink details beautifully.",
    icon: UtensilsCrossed,
  },
  {
    title: "Itinerary",
    description:
      "Give guests a clear timeline so they know what is happening throughout the event.",
    icon: CalendarDays,
  },
  {
    title: "Guest Seat Finder",
    description:
      "Allow guests to search their name and instantly find their allocated table.",
    icon: Search,
  },
  {
    title: "Shared Photo Gallery",
    description:
      "Let guests upload and view photos in one shared gallery before, during or after the event.",
    icon: Images,
  },
  {
    title: "RSVP Form",
    description:
      "Collect attendance confirmations and useful guest details digitally.",
    icon: ClipboardCheck,
  },
 
  {
    title: "Custom Domain",
    description:
      "Use a personalised website address that is easy to remember and share.",
    icon: Globe2,
  },

  {
    title: "Additional Pages",
    description:
      "Need something different? Extra pages and custom features can be created around your event.",
    icon: Plus,
  },
];

const eventTypes = [
  "Weddings",
  "Engagements",
  "Birthdays",
  "Baby Showers",
  "Graduations",
  "Corporate Events",
  "Charity Events",
  "Awards Evenings",
  "Religious Celebrations",
  "Bespoke Events",
];

export default function ServicesPage() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-container">
          <p className="services-eyebrow">Build your website</p>

          <h1>Choose the features that suit your event</h1>

          <p className="services-intro">
            Every EventStack website is designed around your event. Choose as
            many or as few features as you need, and we’ll bring them together
            in one beautifully designed website.
          </p>

          <a href="#services-list" className="services-primary-link">
            Explore the options
          </a>
        </div>
      </section>

      <section id="services-list" className="services-list-section">
        <div className="services-container">
          <div className="services-section-heading">
            <p className="services-eyebrow">Available features</p>
            <h2>Create the website your guests need</h2>
            <p>
              Select the pages, tools and details that are right for your
              celebration.
            </p>
          </div>

          <div className="services-grid">
            {services.map(({ title, description, icon: Icon }) => (
              <article className="service-card" key={title}>
                <div className="service-icon">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="event-types-section">
        <div className="services-container">
          <div className="services-section-heading">
            <p className="services-eyebrow">Designed for</p>
            <h2>Websites for every kind of celebration</h2>
          </div>

          <div className="event-type-list">
            {eventTypes.map((eventType) => (
              <span key={eventType}>{eventType}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="services-container">
          <p className="services-eyebrow">Start creating</p>

          <h2>Build a website that feels completely yours</h2>

          <p>
            Tell us about your event, your style and the features you’d like to
            include. We’ll shape them into one cohesive guest experience.
          </p>

          <Link href="/contact" className="services-cta-link">
            Start your enquiry
          </Link>
        </div>
      </section>
    </main>
  );
}