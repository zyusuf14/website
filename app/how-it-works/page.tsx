import Link from "next/link";
import {
  MessageCircleMore,
  Sparkles,
  PencilRuler,
  Eye,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tell us about your event",
    description:
      "Complete the enquiry form with your event type, names, colour palette, inspiration and the features you would like to include.",
    icon: MessageCircleMore,
  },
  {
    number: "02",
    title: "We shape your ideas",
    description:
      "We review your enquiry, bring your ideas together and confirm the direction, requirements and expected timeframe.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Your website is designed",
    description:
      "We create a bespoke website that reflects the style, personality and atmosphere of your event.",
    icon: PencilRuler,
  },
  {
    number: "04",
    title: "You review the preview",
    description:
      "You receive a preview and can request agreed changes to wording, imagery, colours and event information.",
    icon: Eye,
  },
  {
    number: "05",
    title: "Launch and share",
    description:
      "Once everything is approved, your website is published and ready to share with guests through social media or a QR code.",
    icon: Rocket,
  },
];

export default function HowItWorksPage() {
  return (
    <main className="process-page">
      <section className="process-hero">
        <div className="process-container">
          <p className="process-eyebrow">How it works</p>

          <h1>From first idea to ready-to-share</h1>

          <p className="process-intro">
            Creating your event website should feel exciting, not complicated.
            We guide you through each stage and keep the process clear from
            start to finish.
          </p>
        </div>
      </section>

      <section className="process-section">
        <div className="process-container process-list">
          {steps.map(({ number, title, description, icon: Icon }, index) => (
            <div key={title}>
              <article
                className={`process-step ${
                  index % 2 === 0 ? "process-step-left" : "process-step-right"
                }`}
              >
                <div className="process-number">{number}</div>

                <div className="process-icon">
                  <Icon size={28} strokeWidth={1.6} />
                </div>

                <div className="process-copy">
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </article>

              {index < steps.length - 1 && (
  <div className="timeline-line">
    <span className="timeline-dot"></span>
  </div>
)}
            </div>
          ))}
        </div>
      </section>

      <section className="process-note">
        <div className="process-container">
          <p className="process-eyebrow">A collaborative process</p>

          <h2>Clear, considered and completely tailored</h2>

          <p>
            You will always know what stage your website is at, what we need
            from you and what happens next.
          </p>
        </div>
      </section>

      <section className="process-cta">
        <div className="process-container">
          <p className="process-eyebrow">Ready when you are</p>

          <h2>Let’s start shaping your event website</h2>

          <Link href="/contact" className="process-cta-link">
            Start your enquiry
          </Link>
        </div>
      </section>
    </main>
  );
}