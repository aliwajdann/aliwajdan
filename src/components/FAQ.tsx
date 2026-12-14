"use client";

import { useId, useState } from "react";

const faqs = [
  {
    question: "Can you build from my Figma design?",
    answer: "Yes. I built mellme.com from a Figma design on my own.",
  },
  {
    question: "Can you improve a store I already have?",
    answer: "Yes. On leder-klaus.de I worked on the interface and the path to ordering.",
  },
  {
    question: "Do you only work with Shopify?",
    answer: "No. I also build web apps with React and Next.js.",
  },
];

function FAQItem({ question, answer }: (typeof faqs)[number]) {
  const panelId = useId();
  const [open, setOpen] = useState(true);

  return (
    <div className="portfolio-faq-item">
      <button
        type="button"
        className="portfolio-faq-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((expanded) => !expanded)}
      >
        <span>
          <span className="portfolio-faq-marker" aria-hidden="true">
            <span className="accordion-icon" />
          </span>{question}
        </span>
      </button>
      <div id={panelId} className="accordion-panel" data-open={open || undefined} aria-hidden={!open} inert={!open}>
        <div className="accordion-content">
          <p>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="portfolio-faq" aria-labelledby="faq-title">
      <h2 className="portfolio-title" id="faq-title">Questions</h2>
      <div>
        {faqs.map((faq) => <FAQItem key={faq.question} {...faq} />)}
      </div>
    </section>
  );
}
