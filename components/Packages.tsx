import ChoosePackageButton from "./ChoosePackageButton";
import { PACKAGE } from "./packageOptions";
import SectionHead from "./SectionHead";

const packages = [
  {
    count: "1",
    unit: "day",
    title: "Wedding Day",
    sub: "Coverage of the wedding day only.",
    items: [
      "Couple entry and varmala reel",
      "Special moments of the pheras and rituals",
      "Moments with the family",
      "Instagram-ready vertical reels",
    ],
    value: PACKAGE.one,
    popular: false,
  },
  {
    count: "2",
    unit: "days",
    title: "Haldi / Sangeet + Wedding",
    sub: "One pre-wedding function plus the wedding day.",
    items: [
      "Full coverage of Haldi or Sangeet",
      "All wedding day reels",
      "Dance and entry special reels",
      "A special highlight reel for the couple",
    ],
    value: PACKAGE.two,
    popular: true,
  },
  {
    count: "3+",
    unit: "days",
    title: "The Full Wedding",
    sub: "Every function, from Haldi to reception.",
    items: [
      "Haldi, Mehendi, Sangeet, Wedding — everything",
      "Separate reels for every function",
      "Coverage of both groom and bride sides",
      "A final highlight reel of the whole wedding",
    ],
    value: PACKAGE.three,
    popular: false,
  },
];

export default function Packages() {
  return (
    <section id="packages">
      <div className="wrap">
        <SectionHead
          kicker="Packages"
          title="How many days of reels coverage?"
        >
          Choose a package based on your functions. Pricing depends on the date,
          location and number of days, and is shared on enquiry.
        </SectionHead>
        <div className="packages">
          {packages.map((p) => (
            <article className={p.popular ? "pack hot" : "pack"} key={p.value}>
              {p.popular && <span className="tag">Most popular</span>}
              <div className="days">
                {p.count} <span style={{ fontSize: "1.3rem" }}>{p.unit}</span>
              </div>
              <h3>{p.title}</h3>
              <p className="sub">{p.sub}</p>
              <ul>
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ChoosePackageButton
                value={p.value}
                className={p.popular ? "btn-gold" : "btn-maroon"}
              />
            </article>
          ))}
        </div>
        <p className="pack-note">
          Your functions are different from these? Write the details in your
          enquiry and we will build a package for you.
        </p>
      </div>
    </section>
  );
}
