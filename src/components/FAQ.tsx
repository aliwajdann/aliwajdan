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

export default function FAQ() {
  return (
    <section className="portfolio-faq" aria-labelledby="faq-title">
      <h2 className="portfolio-title" id="faq-title" data-reveal>Questions</h2>
      <div data-faq>
        {faqs.map(({ question, answer }) => (
          <details key={question} open>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
