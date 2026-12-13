import Image, { type StaticImageData } from "next/image";

export default function About({ portrait }: { portrait?: StaticImageData }) {
  return (
    <section className="portfolio-about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 className="portfolio-title" id="about-title" data-reveal>Who I am</h2>
        <p className="about-intro">I’m Ali, a frontend developer from Pakistan. I taught myself web development, mostly on YouTube, and I’m studying BS IT at the Virtual University of Pakistan.</p>
        <p>I’ve worked as a Shopify developer at Volpea Solutions and Tab on Tech.</p>
      </div>
      <div className="about-portrait" data-reveal>
        {portrait ? (
          <Image src={portrait} alt="Ali" fill sizes="(max-width: 488px) 90vw, 440px" />
        ) : (
          <span>Your photo</span>
        )}
      </div>
    </section>
  );
}
