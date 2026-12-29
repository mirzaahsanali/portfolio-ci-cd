import { useState } from "react";
import SectionTitle from "@/components/SectionTitle";
import { Send, Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import { contacts, socialLinks } from "@/data/portfolio-data";


const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108882.03122045576!2d74.27432!3d31.482435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe9765802ed2!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000";

const CONTACT_DETAILS = {
  email: contacts.email,
  phone: contacts.phone,
  linkedin: socialLinks.find((link) => link.label === "LinkedIn")?.href || "https://www.linkedin.com/in/mirzaahsanali",
  github: socialLinks.find((link) => link.label === "GitHub")?.href || "https://github.com/mirzaahsanali",
  location: contacts.location,
};

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: CONTACT_DETAILS.email,
    href: `mailto:${CONTACT_DETAILS.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT_DETAILS.phone,
    href: `tel:${CONTACT_DETAILS.phone.replace(/\s/g, "")}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/mirzaahsanali",
    href: CONTACT_DETAILS.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/mirzaahsanali",
    href: CONTACT_DETAILS.github,
  },
  {
    icon: MapPin,
    label: "Location",
    value: CONTACT_DETAILS.location,
    href: null,
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  const { name, email, message } = formData;
  const to = encodeURIComponent(CONTACT_DETAILS.email);
  const subject = encodeURIComponent(`Contacting through Portfolio`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.open(
    `https://mail.google.com/mail/?view=cm&to=${to}&su=${subject}&body=${body}`,
    "_blank"
  );
  setSubmitted(true);
  setTimeout(() => setSubmitted(false), 4000);
};

  return (
    <>
      <SectionTitle>Contact</SectionTitle>

      {/* Map */}
      <div className="w-full h-64 rounded-xl bg-secondary border border-vcard-card-border mb-6 overflow-hidden">
        <iframe
          src={MAP_EMBED_URL}
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(1) invert(0.92)" }}
          loading="lazy"
          title="Location map"
        />
      </div>

      {/* Contact details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {contactItems.map(({ icon: Icon, label, value, href }) => (
          <div
            key={label}
            className="flex items-center gap-3 bg-secondary border border-vcard-card-border rounded-xl px-4 py-3"
          >
            <span className="flex-none flex items-center justify-center w-8 h-8 rounded-lg bg-vcard-gold/10 text-vcard-gold">
              <Icon className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-vcard-text-muted mb-0.5">{label}</p>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-sm text-foreground truncate hover:text-vcard-gold transition-colors"
                >
                  {value}
                </a>
              ) : (
                <p className="text-sm text-foreground truncate">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-foreground text-lg font-semibold mb-4">Contact Form</h3>

      {submitted && (
        <div className="mb-4 px-4 py-3 rounded-xl bg-vcard-gold/10 border border-vcard-gold/30 text-sm text-vcard-gold">
          ✓ Your email client should have opened. Thanks for reaching out!
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-secondary border border-vcard-card-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-vcard-text-muted outline-none focus:border-vcard-gold transition-colors"
            required
          />
          <input
            type="email"
            placeholder="Email address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-secondary border border-vcard-card-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-vcard-text-muted outline-none focus:border-vcard-gold transition-colors"
            required
          />
        </div>
        <textarea
          placeholder="Your Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={6}
          className="w-full bg-secondary border border-vcard-card-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-vcard-text-muted outline-none focus:border-vcard-gold transition-colors resize-none"
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 bg-vcard-gold text-primary-foreground px-6 py-3 rounded-xl text-sm font-medium hover:bg-vcard-gold-dark transition-colors"
          >
            <Send className="w-4 h-4" />
            Send Message
          </button>
        </div>
      </form>
    </>
  );
};

export default ContactPage;
