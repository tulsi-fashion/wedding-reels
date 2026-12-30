import Image from "next/image";
import heroImg from "@/assets/hero.jpg";

export default function Hero() {
  return (
    <header className="hero">
      <Image
        className="hero-img"
        src={heroImg}
        alt="A smiling bride and groom surrounded by rose petals"
        sizes="(max-width: 1290px) 1290px, 100vw"
        loading="eager"
        fetchPriority="high"
      />
      <div className="wrap hero-in">
        <nav className="nav">
          <div className="brand">
            Krish<small>WEDDING REELS</small>
          </div>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#packages">Packages</a>
            <a href="#process">How it works</a>
            <a className="btn btn-gold" href="#enquiry">
              Send enquiry
            </a>
          </div>
        </nav>
        <div className="hero-copy">
          <span className="sample-chip">✦ This is a sample website</span>
          <h1>
            Every moment of your wedding,
            <span className="serif">alive in a reel.</span>
          </h1>
          <p>
            From the fun of Haldi to the couple entry — we create trending,
            share-worthy reels of the best moments of your wedding, so you can
            relive the day again and again.
          </p>
          <div className="hero-cta">
            <a className="btn btn-gold" href="#enquiry">
              Enquire for your date
            </a>
            <a className="btn btn-ghost" href="#packages">
              View packages
            </a>
          </div>
          <div className="hero-meta">
            <span>Haldi · Mehendi · Sangeet · Wedding</span>
            <span>Groom side / Bride side / Both</span>
            <span>9:16 vertical reels</span>
          </div>
        </div>
      </div>
    </header>
  );
}
