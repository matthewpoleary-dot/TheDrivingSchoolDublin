// components/ContactOptions.tsx: three lanes, WhatsApp in the red one because it is answered fastest

const DISPLAY_PHONE = "+353 86 0235 666";
const TEL_HREF = "tel:+353860235666";
const WHATSAPP_HREF =
  "https://wa.me/353860235666?text=" +
  encodeURIComponent("Hi! I'd like to arrange a driving lesson.");
const EMAIL = "thedrivingschooldublin@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Lesson Enquiry")}`;

const OPTIONS = [
  { title: "WhatsApp", sub: "Fastest response, Mon to Sat", value: "Chat with us directly", href: WHATSAPP_HREF, action: "Message on WhatsApp", external: true },
  { title: "Call", sub: "Speak with the instructor, 8am to 6pm", value: DISPLAY_PHONE, href: TEL_HREF, action: "Call now" },
  { title: "Email", sub: "Usually within a few hours", value: EMAIL, href: MAILTO, action: "Send an email" },
];

export default function ContactOptions() {
  return (
    <ul className="r-ways" role="list" aria-label="Ways to reach us">
      {OPTIONS.map((o) => (
        <li key={o.title}>
          <a href={o.href} {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            <strong>{o.title}</strong>
            <span>{o.sub}</span>
            <span className="r-ways__value">{o.value}</span>
            <span className="r-ways__go">{o.action}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
