import Image from "next/image";
import haldi from "@/assets/haldi.jpg";
import mehendi from "@/assets/mehendi.jpg";
import sangeet from "@/assets/sangeet.jpg";
import weddingDay from "@/assets/wedding-day.jpg";
import SectionHead from "./SectionHead";

const services = [
  {
    name: "Haldi",
    img: haldi,
    alt: "Bride covered in yellow turmeric during the Haldi ceremony",
    text: "Yellow colour, a shower of flowers and family fun.",
  },
  {
    name: "Mehendi",
    img: mehendi,
    alt: "Fine mehendi design on the bride's hands",
    text: "Intricate mehendi designs and celebration with friends.",
  },
  {
    name: "Sangeet",
    img: sangeet,
    alt: "Women dancing on stage during the Sangeet",
    text: "Dance performances, entries and the energy of the stage.",
  },
  {
    name: "Wedding Day",
    img: weddingDay,
    alt: "Bride and groom with guests under a shower of flowers",
    text: "Varmala, pheras and the couple's special moments.",
  },
];

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead
          kicker="Services"
          title="Every function, every emotion — on camera"
        >
          Whether it is one day or three, we capture the special moments of
          every function and turn them into separate reels.
        </SectionHead>
        <div className="services">
          {services.map((s) => (
            <article className="svc" key={s.name}>
              <Image
                src={s.img}
                alt={s.alt}
                sizes="(max-width: 900px) 105vw, 560px"
              />
              <div className="svc-txt">
                <div className="en">{s.name}</div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
