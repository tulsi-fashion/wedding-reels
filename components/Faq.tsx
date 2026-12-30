import SectionHead from "./SectionHead";

const faqs = [
  {
    q: "When will we get the reels?",
    a: "Editing starts after the functions are over. The exact delivery time depends on the package and number of days, and is confirmed at booking.",
  },
  {
    q: "Do you cover both the groom side and bride side?",
    a: "Yes. Choose “Both side” in the enquiry and the team and package are planned accordingly.",
  },
  {
    q: "Do you travel to other cities?",
    a: "Write the wedding location in your enquiry. We will confirm based on the date and location.",
  },
  {
    q: "How is the price decided?",
    a: "Three things decide the price: number of days, which functions are covered, and the location. Send an enquiry to get the exact price.",
  },
];

export default function Faq() {
  return (
    <section className="faq">
      <div className="wrap">
        <SectionHead kicker="FAQ" title="Common questions" />
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
