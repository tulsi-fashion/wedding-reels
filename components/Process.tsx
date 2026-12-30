import SectionHead from "./SectionHead";

const steps = [
  {
    title: "Send an enquiry",
    text: "Fill the form below — date, days, location and budget.",
  },
  {
    title: "Confirm your date",
    text: "We check the date and share the package and price.",
  },
  {
    title: "We shoot the functions",
    text: "Our team captures the moments at every function.",
  },
  {
    title: "Get your reels",
    text: "You receive the edited reels — ready to post.",
  },
];

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <SectionHead
          kicker="How it works"
          title="From booking to reels, in four steps"
        />
        <div className="steps">
          {steps.map((s, i) => (
            <div className="step" key={s.title}>
              <div className="n">{i + 1}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
