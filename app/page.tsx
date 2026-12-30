import Enquiry from "@/components/Enquiry";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Packages from "@/components/Packages";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import Services from "@/components/Services";
import WhyReels from "@/components/WhyReels";

export default function Home() {
  return (
    <EnquiryProvider>
      <Hero />
      <Services />
      <WhyReels />
      <Packages />
      <Quote />
      <Process />
      <Enquiry />
      <Faq />
      <Footer />
      <div className="sticky-cta">
        <a className="btn btn-gold" href="#enquiry">
          Enquire for your date
        </a>
      </div>
    </EnquiryProvider>
  );
}
