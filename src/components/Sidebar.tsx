import { useState, useEffect, useRef, useCallback, type CSSProperties } from "react";
import { Mail, Phone, Calendar, MapPin, ChevronDown } from "lucide-react";
import { SiInstagram, SiDribbble } from "react-icons/si";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { TbBrandFiverr } from "react-icons/tb";
import { profile, contacts, socialLinks } from "@/data/portfolio-data";
import hiVideo from "@/assets/hi.mp4";
import { useClickSound } from "@/hooks/use-click-sound";
import ThemeToggle from "./ThemeToggle";

// Icon mapping for social links by label
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Instagram: SiInstagram,
    LinkedIn: FaLinkedin,
    Github: FaGithub,
    Fiverr: TbBrandFiverr,
    Dribbble: SiDribbble,
};



const Sidebar = () => {
    const [nudge, setNudge] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const nudgeTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const startNudgeTimer = useCallback(() => {
        if (nudgeTimerRef.current) clearInterval(nudgeTimerRef.current);

        // Nudge the avatar every five seconds
        nudgeTimerRef.current = setInterval(() => {
            setNudge(true);
            setTimeout(() => setNudge(false), 600);
        }, 5000);
    }, []);
    const [showContacts, setShowContacts] = useState(false);
    const [particles, setParticles] = useState<
        Array<{ id: string; sx: number; sy: number; tx: number; ty: number; delay: number; duration: number }>
    >([]);
    const { playClickSound } = useClickSound();

    useEffect(() => {
        startNudgeTimer();

        return () => {
            if (nudgeTimerRef.current) clearInterval(nudgeTimerRef.current);
        };
    }, [startNudgeTimer]);

    const handleAvatarClick = () => {
        setNudge(false);
        startNudgeTimer();
        const min = -Math.PI - 0.7; // avoid extreme left bottom edge
        const max = 0.7;
        const angle = Math.random() * (max - min) + min;
        const startRadius = 80;
        const endRadius = 130;
        const durationSeconds = 1;

        const particle = {
            id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
            sx: Math.cos(angle) * startRadius,
            sy: Math.sin(angle) * startRadius,
            tx: Math.cos(angle) * endRadius,
            ty: Math.sin(angle) * endRadius,
            delay: 0,
            duration: durationSeconds,
        };

        setParticles((current) => [...current, particle]);
        playClickSound();

        // Handle Video Playback
        if (!isPlaying) {
            setIsPlaying(true);
            if (videoRef.current) {
                videoRef.current.currentTime = 0;
                videoRef.current.play().catch(error => {
                    console.error("Video play failed:", error);
                    setIsPlaying(false);
                });
            }
        }

        setTimeout(() => {
            setParticles((current) => current.filter((item) => item.id !== particle.id));
        }, durationSeconds * 1000);
    };

    const handleVideoEnd = () => {
        setIsPlaying(false);
    };

    return (
        <aside className="bg-vcard-card border border-vcard-card-border rounded-vcard p-6 lg:p-8 lg:sticky lg:top-16 w-full lg:w-[300px] xl:w-[340px] shrink-0 lg:h-[calc(100vh-8rem)] overflow-y-auto">
            {/* Avatar + Name */}
            <div className="flex flex-col items-center text-center mb-4">
                <div className="relative w-[120px] h-[120px] mb-4">
                    <div className={`w-full h-full ${nudge ? "avatar-nudge" : ""}`}>
                        <div className="w-full h-full rounded-vcard overflow-hidden bg-vcard-bg transition-transform duration-150 active:scale-[0.95]">
                            <button type="button" onClick={handleAvatarClick} className="relative w-full h-full focus:outline-none group">
                                <img
                                    src={profile.avatar}
                                    alt={profile.name}
                                    width={120}
                                    height={120}
                                    loading="lazy"
                                    decoding="async"
                                    className={`w-full h-full object-cover rounded-vcard transition-opacity duration-300 ${isPlaying ? "opacity-0" : "opacity-100"}`}
                                />
                                <video
                                    ref={videoRef}
                                    src={hiVideo}
                                    onEnded={handleVideoEnd}
                                    playsInline
                                    muted={false}
                                    className={`absolute inset-0 w-full h-full object-cover rounded-vcard transition-opacity duration-300 ${isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                                />
                            </button>
                        </div>
                    </div>

                    {/* Particles OUTSIDE clipping */}
                    <div className="pointer-events-none absolute inset-0">
                        {particles.map((particle) => (
                            <span
                                key={particle.id}
                                className="hi-particle absolute"
                                style={
                                    {
                                        fontFamily: "Nok, sans-serif",
                                        fontSize: "52px",
                                        left: "50%",
                                        top: "50%",
                                        "--sx": `${particle.sx}px`,
                                        "--sy": `${particle.sy}px`,
                                        "--tx": `${particle.tx}px`,
                                        "--ty": `${particle.ty}px`,
                                        "--delay": `${particle.delay}s`,
                                        "--duration": `${particle.duration}s`,
                                    } as CSSProperties
                                }
                            >
                                Hi!
                            </span>
                        ))}
                    </div>
                </div>
                <h1 className="text-foreground text-lg font-semibold">{profile.name}</h1>
                <p className="bg-secondary text-vcard-text-light text-xs font-light rounded-lg px-4 py-1 mt-2 whitespace-pre-line">{profile.title}</p>
            </div>

            {/* Show Contacts Toggle (mobile) */}
            <button
                onClick={() => setShowContacts(!showContacts)}
                className="flex items-center justify-center gap-2 w-full lg:hidden text-vcard-text-light text-sm py-2 border-t border-b border-vcard-separator my-4"
            >
                Show Contacts
                <ChevronDown className={`w-4 h-4 transition-transform ${showContacts ? "rotate-180" : ""}`} />
            </button>

            {/* Contact Info */}
            <div className={`${showContacts ? "block" : "hidden"} lg:block`}>
                <div className="border-t border-vcard-separator pt-4 mt-2 space-y-4">
                    <ContactItem
                        icon={<Mail className="w-4 h-4 text-vcard-gold" />}
                        label="Email"
                        value={contacts.email}
                        href={`mailto:${contacts.email}`}
                    />
                    <ContactItem
                        icon={<Phone className="w-4 h-4 text-vcard-gold" />}
                        label="Phone"
                        value={contacts.phone}
                        href={`tel:${contacts.phone.replace(/\s|\(|\)|-/g, "")}`}
                    />
                    <ContactItem icon={<Calendar className="w-4 h-4 text-vcard-gold" />} label="Birthday" value={contacts.birthday} />
                    <ContactItem icon={<MapPin className="w-4 h-4 text-vcard-gold" />} label="Location" value={contacts.location} />
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-4 mt-6 pt-4 border-t border-vcard-separator">
                    {socialLinks.map((link) => {
                        const IconComponent = iconMap[link.label];
                        return (
                            <a
                                target="_blank"
                                key={link.label}
                                href={link.href}
                                aria-label={link.label}
                                className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-vcard-text-muted hover:text-vcard-gold transition-colors"
                            >
                                {IconComponent ? <IconComponent className="w-4 h-4" /> : <span className="text-xs">?</span>}
                            </a>
                        );
                    })}
                </div>
            </div>

            {/* Hide on small screens */}
            <div className="px-1 block lg:hidden absolute top-10 right-4 transform -translate-x-1/2">
                <ThemeToggle />
            </div>
        </aside>
    );
};

const ContactItem = ({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) => (
    <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0 mt-0.5">{icon}</div>
        <div className="min-w-0">
            <p className="text-vcard-text-muted text-[11px] uppercase tracking-wider">{label}</p>
            {href ? (
                <a href={href} className="text-vcard-text-light text-sm hover:text-vcard-gold transition-colors truncate block">
                    {value}
                </a>
            ) : (
                <p className="text-vcard-text-light text-sm">{value}</p>
            )}
        </div>
    </div>
);

export default Sidebar;
