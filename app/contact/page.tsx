"use client";

import { FormEvent, useState } from "react";

const eventTypes = [
  "Wedding",
  "Birthday",
  "Engagement",
  "Corporate Event",
  "Graduation",
  "Other",
];

const addOns = [
  "RSVP System",
  "Table Layout",
  "Seating Plan",
  "Photo Gallery",
  "Menu Page",
  "Itinerary",
];

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setStatus("sending");
    setMessage("");

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    const addOns = formData.getAll("addOns").map(String);

    const payload = {
      clientName: formData.get("clientName"),
      email: formData.get("email"),
      eventType: formData.get("eventType"),
      names: formData.get("names"),
      addOns,
      colourTheme: formData.get("colourTheme"),
      businessName: formData.get("businessName"),
      notes: formData.get("notes"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The enquiry could not be sent.");
      }

      setStatus("success");
      setMessage(
        "Thank you. Your enquiry has been sent successfully. Please allow us 3–5 working days to respond."
      );

      formElement.reset();
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-shell">
        <div className="contact-heading">
          <p className="contact-eyebrow">Start your project</p>

          <h1>Contact Us</h1>

          <p className="contact-intro">
            Tell us a little about your event and the website you have in mind.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="client-name">Your name</label>
            <input
              id="client-name"
              name="clientName"
              type="text"
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </div>

          <fieldset className="form-section">
            <legend>Type of event</legend>

            <div className="option-grid">
              {eventTypes.map((eventType) => (
                <label className="option-card" key={eventType}>
                  <input
                    type="radio"
                    name="eventType"
                    value={eventType}
                    required
                  />
                  <span>{eventType}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="form-field">
            <label htmlFor="names">Names</label>
            <input
              id="names"
              name="names"
              type="text"
              placeholder="For example, Jack & Tasha"
            />
          </div>

          <fieldset className="form-section">
            <legend>Choice of features</legend>

            <div className="option-grid">
              {addOns.map((addOn) => (
                <label className="option-card" key={addOn}>
                  <input
                    type="checkbox"
                    name="addOns"
                    value={addOn}
                  />
                  <span>{addOn}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="form-field">
            <label htmlFor="colour-theme">
              Colour theme or inspiration
            </label>
            <input
              id="colour-theme"
              name="colourTheme"
              type="text"
              placeholder="For example, sage green, cream and botanical"
            />
          </div>

          <div className="form-field">
            <label htmlFor="business-name">
              Business name
              <small>
                If enquiring for business purposes, please include the business
                name.
              </small>
            </label>

            <input
              id="business-name"
              name="businessName"
              type="text"
              placeholder="Business name, if applicable"
            />
          </div>

          <div className="form-field">
            <label htmlFor="notes">Any additional notes</label>
            <textarea
              id="notes"
              name="notes"
              rows={7}
              placeholder="Tell us anything else that would help us understand your vision."
            />
          </div>

          <button
            className="contact-submit"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending..." : "Submit enquiry"}
          </button>

          <p className="contact-response-time">
            Please allow us 3–5 working days to respond.
          </p>

          {message && (
            <div
              className={
                status === "success"
                  ? "contact-success"
                  : "contact-error"
              }
              role="status"
            >
              {message}
            </div>
          )}
        </form>
      </section>
    </main>
  );
}