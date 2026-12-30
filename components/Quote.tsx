import Image from "next/image";
import quoteImg from "@/assets/wedding-day.jpg";

export default function Quote() {
  return (
    <section className="quote">
      <Image
        src={quoteImg}
        alt="Bride and groom under a shower of flowers, surrounded by guests"
        sizes="(max-width: 810px) 810px, 100vw"
      />
      <div className="wrap quote-txt">
        <div className="serif">
          “The day passes,
          <br />
          the reel stays.”
        </div>
        <p>
          The wedding day ends, but in a reel those moments stay fresh forever.
        </p>
      </div>
    </section>
  );
}
