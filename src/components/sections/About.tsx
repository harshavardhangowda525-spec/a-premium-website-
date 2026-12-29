import Image from "next/image";
import { ImageReveal, MaskedHeading, Reveal } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";

const points = [
  { title: "Friendly consultation", text: "Come as you are, with every question you have." },
  { title: "Clear explanations of procedures", text: "Know what is being done, and why, before it begins." },
  { title: "Patient comfort and care", text: "An unhurried pace, with pauses whenever you need them." },
  { title: "Affordable treatment approach", text: "Options and costs discussed openly, up front." },
  { title: "Convenient follow-up visits", text: "Return visits planned around your week." },
];

export function About() {
  return (
    <section id="about" className="section-y relative overflow-hidden">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6 lg:-ml-[max(4rem,calc((100vw-88rem)/2+4rem))]">
          <ImageReveal className="aspect-[5/6] rounded-[2rem] lg:aspect-auto lg:h-[46rem] lg:rounded-l-none lg:rounded-r-[16rem]">
            <Image src="/images/about-family.jpg" alt="Indian mother and father laughing as they lift their baby into the air" fill sizes="(min-width:1024px) 52vw, 100vw" className="object-cover object-[50%_12%]" />
          </ImageReveal>
          <div className="absolute -bottom-8 right-0 w-2/5 max-w-60 rounded-t-full rounded-b-3xl border-[8px] border-ivory bg-ivory lg:right-4">
            <ImageReveal className="aspect-[4/5] rounded-t-full rounded-b-2xl" delay={0.25}>
              <Image src="/images/explaining.jpg" alt="Smiling dentist showing a patient a model of a tooth" fill sizes="15rem" className="object-cover object-[52%_50%]" />
            </ImageReveal>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:self-center">
          <MaskedHeading text="Where Every Smile Matters." className="text-title text-navy" />
          <Reveal delay={0.1}>
            <p className="mt-7 text-lead leading-relaxed">
              HappyDent is a family dental clinic in Laggere, Bengaluru, where people are listened to before they are treated. Care here is comfortable, approachable and professional, for the first-time visitor as much as the regular.
            </p>
          </Reveal>
          <ul className="mt-10">
            {points.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.06} y={22}>
                  <div className="group relative border-t border-navy/15 py-4.5">
                    <span aria-hidden className="absolute -top-px left-0 h-px w-0 bg-teal transition-[width] duration-700 ease-glide group-hover:w-full" />
                    <h3 className="text-lg text-navy">{p.title}</h3>
                    <p className="mt-1 leading-relaxed">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-6"><ButtonLink href="#dentist" variant="ghostDark" arrow>Meet Dr. Vinutha</ButtonLink></Reveal>
        </div>
      </div>
    </section>
  );
}
