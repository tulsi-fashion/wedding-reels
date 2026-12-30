"use client";

import { useEffect, useRef, useState } from "react";
import { useEnquiry } from "./EnquiryProvider";
import { DAY_OPTIONS } from "./packageOptions";
import SectionHead from "./SectionHead";

const SIDES = ["Groom side", "Bride side", "Both side"];

const BUDGETS = [
  "Up to ₹15,000",
  "₹15,000 – ₹25,000",
  "₹25,000 – ₹40,000",
  "More than ₹40,000",
  "Please share your price first",
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December",
];

/** "2027-02-14" -> "14 February 2027" */
function formatDate(value: string) {
  const [year, month, day] = value.split("-");
  if (!year || !month || !day) return value;
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}

const line = (label: string, value: string) => `${label} :- ${value || "—"}`;

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // Clipboard API is missing or blocked (e.g. a page not served over HTTPS).
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
}

export default function Enquiry() {
  const { days, setDays } = useEnquiry();
  const [couple, setCouple] = useState("");
  const [date, setDate] = useState("");
  const [side, setSide] = useState("Both side");
  const [location, setLocation] = useState("");
  const [budget, setBudget] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const message = [
    "Hello! Can I get more info on this?",
    "",
    "My details:-",
    line("Wedding Date", formatDate(date)),
    line("How many days reels cover", days),
    line("Groom side/Bride side / Both side?", side),
    line("Groom/bride- Couple name?", couple.trim()),
    line("Wedding location", location.trim()),
    line("Your Budget", budget),
  ].join("\n");

  async function handleCopy() {
    await copyText(message);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2600);
  }

  return (
    <section className="enquiry" id="enquiry">
      <div className="wrap">
        <SectionHead kicker="Enquiry" title="Send your details">
          Fill the form and a WhatsApp message is prepared for you. Copy it and
          send it directly.
        </SectionHead>
        <div className="enq-grid">
          <form
            className="card"
            autoComplete="off"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="field">
              <label htmlFor="couple">Couple name</label>
              <input
                id="couple"
                type="text"
                placeholder="e.g. Rahul ❤ Priya"
                value={couple}
                onChange={(e) => setCouple(e.target.value)}
              />
            </div>
            <div className="two">
              <div className="field">
                <label htmlFor="date">Wedding date</label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="days">How many days to cover?</label>
                <select
                  id="days"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                >
                  <option value="">Select</option>
                  {DAY_OPTIONS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label>Groom side, Bride side or Both?</label>
              <div
                className="seg"
                role="group"
                aria-label="Groom side, Bride side or Both"
              >
                {SIDES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    aria-pressed={side === s}
                    onClick={() => setSide(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="two">
              <div className="field">
                <label htmlFor="location">Wedding location</label>
                <input
                  id="location"
                  type="text"
                  placeholder="City / venue name"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="budget">Your budget</label>
                <select
                  id="budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  <option value="">Select</option>
                  {BUDGETS.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </div>
            </div>
          </form>
          <div className="preview">
            <div className="phone" aria-live="polite">
              <div className="phone-head">
                <div className="avatar">K</div>
                <div>
                  <b>Krish Wedding Reels</b>
                  <span>WhatsApp message preview</span>
                </div>
              </div>
              <div className="bubble">{message}</div>
            </div>
            <button
              className={copied ? "btn btn-gold copied" : "btn btn-gold"}
              type="button"
              onClick={handleCopy}
            >
              {copied ? "Copied ✓ Now paste it on WhatsApp" : "Copy message"}
            </button>
            <p className="preview-note">
              In this sample, the message is copied. Once your WhatsApp number
              is added, this button will send the message straight to your
              WhatsApp.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
