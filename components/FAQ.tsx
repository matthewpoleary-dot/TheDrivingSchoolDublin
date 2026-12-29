// components/FAQ.tsx — questions beside their heading; each opens in place
import { Plus } from "@/components/lton/Icons";

type FAQItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Manual or automatic?",
    answer:
      "We offer lessons for both manual and automatic. Lessons in our instructor's car are manual only. For automatic lessons, you'll need to use your own car. We can discuss which option is best for your needs.",
  },
  {
    question: "What is EDT?",
    answer:
      "EDT (Essential Driver Training) is a mandatory 12-lesson programme for learner drivers in Ireland. We offer structured EDT packages that cover all required modules, helping you build confidence and skills progressively.",
  },
  {
    question: "How long are lessons?",
    answer:
      "Standard lessons are 60 minutes. Pre-test sessions are 90 minutes to cover test routes thoroughly.",
  },
  {
    question: "When are you available?",
    answer:
      "We offer flexible scheduling including weekday and evening lessons. Contact us with your preferred times and we'll work to find a time that suits you.",
  },
  {
    question: "Do you offer weekend lessons?",
    answer:
      "Yes. We run weekend and evening lessons subject to availability. Weekend times are in high demand and priced at a premium rate reflecting limited instructor availability. Contact us for current rates and availability.",
  },
  {
    question: "Do you provide a car for the test?",
    answer:
      "Yes. We offer car hire for your test day. We have three options: meet at the test centre (from €150), local pickup and drop-off (from €200), or car hire plus a pre-test lesson (from €245). Prices shown are for Monday to Friday tests. Saturday test dates are available on request. The car is fully insured and roadworthy, and we'll arrive early to ensure everything is ready.",
  },
];

export default function FAQ() {
  return (
    <section className="r-section r-side" aria-labelledby="faq-title">
      <div className="r-side__head">
        <h2 id="faq-title" className="r-h2">Asked, answered.</h2>
        <p>The questions learners ask most before they start.</p>
      </div>

      <div className="r-faq">
        {FAQ_ITEMS.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <span className="r-faq__icon" aria-hidden="true"><Plus size={18} /></span>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
