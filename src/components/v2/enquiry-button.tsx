"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { seatingAreas } from "@/lib/content";
import { restaurant } from "@/lib/restaurant";

const whatsappNumber = "919901158899";

export function EnquiryButton({
  children,
  className,
  seating,
}: {
  children: ReactNode;
  className?: string;
  seating?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const baseId = useId();
  const [sent, setSent] = useState(false);
  const [lastUrl, setLastUrl] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  function open() {
    setSent(false);
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const lines = [
      "Table / event enquiry - Food Planks",
      `Name: ${String(data.get("name") ?? "")}`,
      `Phone: ${String(data.get("phone") ?? "")}`,
      `Guests: ${String(data.get("guests") ?? "")}`,
      `Date: ${String(data.get("date") || "Flexible")}`,
      `Session: ${String(data.get("session") ?? "")}`,
      `Type: ${String(data.get("eventType") ?? "")}`,
      `Seating: ${String(data.get("seating") || "No preference")}`,
      data.get("notes") ? `Notes: ${String(data.get("notes"))}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    setLastUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <button type="button" className={className} onClick={open}>
        {children}
      </button>

      <dialog
        ref={dialogRef}
        className="v2-dialog"
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="v2-dialog-panel">
          <div className="v2-dialog-head">
            <div>
              <p className="v2-dialog-kicker">Yelahanka New Town, Bengaluru</p>
              <h2 className="v2-dialog-title" id={titleId}>
                Reserve a table
              </h2>
            </div>
            <button
              type="button"
              className="v2-dialog-close"
              onClick={close}
              aria-label="Close enquiry form"
            >
              <X size={18} />
            </button>
          </div>

          <p className="v2-dialog-intro">
            Tell us when you are coming and how many of you there are. For 12+ guests or a banquet,
            share the details and we will get back to you with options.
          </p>

          {sent ? (
            <div className="v2-form-success" role="status">
              <h3>Your enquiry is ready in WhatsApp.</h3>
              <p>
                Send the message and our team will confirm your table. If WhatsApp did not open,{" "}
                <a href={lastUrl} target="_blank" rel="noreferrer">
                  open it here
                </a>{" "}
                or call <a href={restaurant.contactUrl}>{restaurant.phone}</a>.
              </p>
              <button type="button" className="v2-btn v2-btn--forest v2-btn--small" onClick={close}>
                Done
              </button>
            </div>
          ) : (
            <form className="v2-form" onSubmit={handleSubmit}>
              <div className="v2-form-grid">
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-name`}>
                    Full name
                  </label>
                  <input
                    className="v2-input"
                    id={`${baseId}-name`}
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </div>
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-phone`}>
                    Phone number
                  </label>
                  <input
                    className="v2-input"
                    id={`${baseId}-phone`}
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91"
                  />
                </div>
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-guests`}>
                    Guests
                  </label>
                  <select
                    className="v2-select"
                    id={`${baseId}-guests`}
                    name="guests"
                    defaultValue="3–4 guests"
                  >
                    <option>1–2 guests</option>
                    <option>3–4 guests</option>
                    <option>5–8 guests</option>
                    <option>9–12 guests</option>
                    <option>12+ guests</option>
                  </select>
                </div>
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-date`}>
                    Date
                  </label>
                  <input className="v2-input" id={`${baseId}-date`} name="date" type="date" />
                </div>
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-session`}>
                    Session
                  </label>
                  <select
                    className="v2-select"
                    id={`${baseId}-session`}
                    name="session"
                    defaultValue="Dinner"
                  >
                    <option>Lunch</option>
                    <option>Dinner</option>
                  </select>
                </div>
                <div className="v2-field">
                  <label className="v2-label" htmlFor={`${baseId}-type`}>
                    Occasion
                  </label>
                  <select className="v2-select" id={`${baseId}-type`} name="eventType">
                    <option>Table reservation</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Family function</option>
                    <option>Corporate event</option>
                    <option>Private party</option>
                    <option>Banquet</option>
                  </select>
                </div>
                <div className="v2-field v2-field--full">
                  <label className="v2-label" htmlFor={`${baseId}-seating`}>
                    Seating preference
                  </label>
                  <select
                    className="v2-select"
                    id={`${baseId}-seating`}
                    name="seating"
                    defaultValue={seating ?? ""}
                  >
                    <option value="">No preference</option>
                    {seatingAreas.map((area) => (
                      <option key={area.id} value={area.title}>
                        {area.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="v2-field v2-field--full">
                  <label className="v2-label" htmlFor={`${baseId}-notes`}>
                    Notes (optional)
                  </label>
                  <textarea
                    className="v2-textarea"
                    id={`${baseId}-notes`}
                    name="notes"
                    placeholder="Birthday cake, high chairs, banquet package..."
                  />
                </div>
              </div>

              <p className="v2-form-note">
                This opens WhatsApp with your details so our team can reply directly. Prefer to
                talk? Call <a href={restaurant.contactUrl}>{restaurant.phone}</a> or{" "}
                <a href="tel:+919901178899">{restaurant.phoneSecondary}</a>.
              </p>

              <button type="submit" className="v2-btn v2-btn--forest v2-form-submit">
                Send enquiry
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
