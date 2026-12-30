import SectionHead from "./SectionHead";

const features = [
  {
    title: "Trending audio",
    text: "The song of the moment for every reel, edited to the beat.",
  },
  {
    title: "Couple entry special",
    text: "Dedicated coverage for the entry, first look and varmala moments.",
  },
  {
    title: "Family moments",
    text: "Parents' emotions, friends' fun — everything in the reel.",
  },
  {
    title: "Instagram-ready",
    text: "9:16 vertical format with captions, ready to post directly.",
  },
];

export default function WhyReels() {
  return (
    <section className="dark">
      <div className="wrap">
        <SectionHead
          kicker="Why Reels"
          title="Not just a video — a reel people share"
        >
          Nobody watches long videos. We make short, trending reels that family
          and friends watch again and again, and share.
        </SectionHead>
        <div className="features">
          {features.map((f, i) => (
            <div className="feat" key={f.title}>
              <div className="num">{String(i + 1).padStart(2, "0")}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
