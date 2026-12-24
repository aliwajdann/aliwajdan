import Image from "next/image";
import portrait from "@/app/portrait.png";


export default function About() {
  return (
    <section className="portfolio-about" aria-labelledby="about-title">
      <div className="about-copy">
        <h2 className="portfolio-title" id="about-title">Who I am</h2>
        <p className="about-intro">I’m a frontend developer from Pakistan. I taught myself web development and am studying for a BS in Information Technology at the Virtual University of Pakistan.</p>
      </div>
      <div className="about-portrait">
        {portrait ? (
          <Image src={portrait} alt="Ali" fill sizes="(max-width: 488px) 90vw, 440px" />
        ) : (
          <span>Your photo</span>
        )}
      </div>
    </section>
  );
}
