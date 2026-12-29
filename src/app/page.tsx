import { About } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Contact } from "@/components/sections/Contact";
import { Dentist } from "@/components/sections/Dentist";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChoose } from "@/components/sections/WhyChoose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Dentist />
      <WhyChoose />
      <Testimonials />
      <Booking />
      <Contact />
    </>
  );
}
