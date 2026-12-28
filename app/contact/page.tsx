// app/contact/page.tsx
import ContactForm from "@/components/ContactForm";
import ContactOptions from "@/components/ContactOptions";
import Band from "@/components/road/Band";

export default function Contact() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "The Driving School Dublin",
    telephone: "+353860235666",
    email: "thedrivingschooldublin@gmail.com",
    url: "https://thedrivingschooldublin.com",
    address: { "@type": "PostalAddress", addressLocality: "Dublin", addressCountry: "IE" },
    openingHours: "Mo-Sa 08:00-18:00",
  };

  return (
    <div className="r-page">
      <Band lines={["Get in", "touch"]} wide>
        <p>WhatsApp gets the fastest answer. Call or email if you prefer.</p>
      </Band>

      <ContactOptions />

      <section className="r-section r-side" aria-labelledby="form-title">
        <div className="r-side__head">
          <h2 id="form-title" className="r-h2">Or send a message.</h2>
          <p>Fill out the form and we&apos;ll be in touch shortly.</p>
        </div>
        <ContactForm />
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
