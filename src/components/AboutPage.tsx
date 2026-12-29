import SectionTitle from "@/components/SectionTitle";
import { profile, services, testimonials } from "@/data/portfolio-data";

const TestimonialCard = ({ name, country, text, avatar }: { name: string; country: string; text: string; avatar: string | null }) => {
    const avatarUrl = avatar || "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=random";

    return (
        <div className="testimonial-card">
            <div className="flex items-center gap-3 mb-3">
                <img src={avatarUrl} alt={name} className="w-10 h-10 rounded-full object-cover" loading="lazy" decoding="async" />
                <h4 className="text-foreground text-sm font-semibold capitalize">
                    {name} <span>{country}</span>
                </h4>
            </div>
            <p className="text-vcard-text-muted text-xs leading-relaxed">{text}</p>
        </div>
    );
};

const AboutPage = () => (
    <>
        <SectionTitle>About me</SectionTitle>

        <div className="text-vcard-text-light text-sm leading-relaxed space-y-4 mb-8">
            {profile.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
            ))}
        </div>

        {/* Services */}
        <h3 className="text-foreground text-lg font-semibold mb-4">What I'm doing</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {services.map((s) => (
                <div key={s.title} className="bg-secondary border border-vcard-card-border rounded-xl p-5 flex gap-4">
                    <div className="w-12 h-12 rounded-lg bg-background/50 flex items-center justify-center shrink-0">
                        <s.icon className="w-6 h-6 text-vcard-gold" />
                    </div>
                    <div>
                        <h4 className="text-foreground text-sm font-semibold mb-1">{s.title}</h4>
                        <p className="text-vcard-text-muted text-xs leading-relaxed">{s.desc}</p>
                    </div>
                </div>
            ))}
        </div>

        {/* Testimonials */}
        <h3 className="text-foreground text-lg font-semibold mb-4">Testimonials</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {testimonials.map((t) => (
                <TestimonialCard key={t.name} name={t.name} country={t.country} text={t.text} avatar={t.avatar} />
            ))}
        </div>

        <center>
            <p className="text-vcard-text-muted text-sm leading-relaxed">
                Note: All these testimonials are from my{" "}
                <a
                    href="https://fiverr.com/users/the_mirza_ahsan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-vcard-gold hover:underline"
                >
                    Fiverr profile
                </a>
            </p>
        </center>
    </>
);

export default AboutPage;
