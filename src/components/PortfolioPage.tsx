import { useState, useEffect, useCallback } from "react";
import SectionTitle from "@/components/SectionTitle";
import { Eye, ArrowLeft, ExternalLink, Github, Lock, ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects, portfolioFilters, type Project, type ProjectCategory } from "@/data/portfolio-data";
import { useClickSound } from "@/hooks/use-click-sound";

// gallery thumbnails
const GalleryThumbnail = ({ src, alt, onClick }: { src: string; alt: string; onClick: () => void }) => {
    return (
        <button onClick={onClick} className="group flex-none h-72 sm:h-96 rounded-xl overflow-hidden snap-start hover:opacity-80 transition-opacity flex items-center justify-center bg-background">
            <img src={src} alt={alt} loading="lazy" decoding="async" className="rounded-md h-full max-w-full object-contain" />
        </button>
    );
};

// portfolio grid thumbnail
const PortfolioGridThumbnail = ({ src, alt, title, category, onClick }: { src: string; alt: string; title: string; category: string; onClick: () => void }) => {
    return (
        <button onClick={onClick} className="group block text-left">
            <div className="relative rounded-xl overflow-hidden mb-3">
                <img src={src} alt={alt} className="w-full aspect-[4/3] object-cover" loading="lazy" />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Eye className="w-8 h-8 text-vcard-gold" />
                </div>
            </div>
            <h3 className="text-foreground text-sm font-semibold">{title}</h3>
            <p className="text-vcard-text-muted text-xs">{category}</p>
        </button>
    );
};

const PortfolioPage = () => {
    const { playClickSound, playTabSound } = useClickSound();
    const [activeFilter, setActiveFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [showPrivatePopup, setShowPrivatePopup] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const [animDirection, setAnimDirection] = useState<"in" | "out">("in");
    const [fullscreenImageIndex, setFullscreenImageIndex] = useState<number | null>(null);
    const [galleryButtonTheme, setGalleryButtonTheme] = useState<"light" | "dark">("light");
    const [unavailablePopup, setUnavailablePopup] = useState<"liveDemo" | "github" | null>(null);
    const devCategories = ["Web & App Development", "App Development", "Web Development"];

    const projectMatchesFilter = (project: Project) => {
        const categories = Array.isArray(project.category) ? project.category : [project.category];

        if (activeFilter === "All") {
            return true;
        }

        if (activeFilter === "Web & App Development") {
            return categories.some((c) => ["Web Development", "Web & App Development", "App Development"].includes(c));
        }

        return categories.includes(activeFilter as ProjectCategory);
    };

    const filtered = projects.filter(projectMatchesFilter);

    const openProject = (project: Project) => {
        playClickSound();
        setSelectedProject(project);
        setAnimDirection("in");
        setIsAnimating(true);
    };

    const closeProject = () => {
        setAnimDirection("out");
        setIsAnimating(true);
        setTimeout(() => {
            setSelectedProject(null);
            setIsAnimating(false);
        }, 250);
    };

    const openFullscreenGallery = (imageIndex: number) => {
        setFullscreenImageIndex(imageIndex);
    };

    const closeFullscreenGallery = () => {
        setFullscreenImageIndex(null);
    };

    const goToPreviousImage = useCallback(() => {
        if (fullscreenImageIndex !== null && selectedProject) {
            setFullscreenImageIndex(fullscreenImageIndex === 0 ? selectedProject.gallery.length - 1 : fullscreenImageIndex - 1);
        }
    }, [fullscreenImageIndex, selectedProject]);

    const goToNextImage = useCallback(() => {
        if (fullscreenImageIndex !== null && selectedProject) {
            setFullscreenImageIndex(fullscreenImageIndex === selectedProject.gallery.length - 1 ? 0 : fullscreenImageIndex + 1);
        }
    }, [fullscreenImageIndex, selectedProject]);

    useEffect(() => {
        const handleKeydown = (e: KeyboardEvent) => {
            if (fullscreenImageIndex === null) return;
            if (e.key === "ArrowLeft") goToPreviousImage();
            if (e.key === "ArrowRight") goToNextImage();
            if (e.key === "Escape") closeFullscreenGallery();
        };
        window.addEventListener("keydown", handleKeydown);
        return () => window.removeEventListener("keydown", handleKeydown);
    }, [fullscreenImageIndex, goToPreviousImage, goToNextImage]);

    useEffect(() => {
        if (!selectedProject || fullscreenImageIndex === null) {
            setGalleryButtonTheme("light");
            return;
        }

        const imgSrc = selectedProject.gallery[fullscreenImageIndex];
        const image = new Image();
        image.crossOrigin = "anonymous";
        image.src = imgSrc;

        const updateTheme = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) {
                setGalleryButtonTheme("light");
                return;
            }

            const width = Math.min(64, image.naturalWidth);
            const height = Math.min(64, image.naturalHeight);
            canvas.width = width;
            canvas.height = height;
            ctx.drawImage(image, 0, 0, width, height);
            const data = ctx.getImageData(0, 0, width, height).data;
            let total = 0;
            let count = 0;

            for (let i = 0; i < data.length; i += 4) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                total += 0.299 * r + 0.587 * g + 0.114 * b;
                count += 1;
            }

            const brightness = total / count;
            setGalleryButtonTheme(brightness > 150 ? "dark" : "light");
        };

        image.onload = updateTheme;
        image.onerror = () => setGalleryButtonTheme("light");
    }, [selectedProject, fullscreenImageIndex]);

    if (selectedProject) {
        return (
            <div className={`${animDirection === "in" ? "animate-detail-in" : "animate-detail-out"}`}>
                <div className="flex items-center gap-3 mb-6">
                    <button
                        onClick={closeProject}
                        className="w-8 h-8 rounded-sm border border-vcard-card-border bg-secondary flex items-center justify-center text-vcard-text-light hover:text-vcard-gold transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </button>
                    <h2 className="text-foreground text-2xl font-semibold">{selectedProject.title}</h2>
                </div>

                <div className="flex gap-3 rounded-md overflow-x-auto mb-6 pb-2 snap-x snap-mandatory scrollbar-rounded">
                    {selectedProject.gallery.map((img, i) => (
                        <GalleryThumbnail key={i} src={img} alt={`${selectedProject.title} screenshot ${i + 1}`} onClick={() => openFullscreenGallery(i)} />
                    ))}
                </div>

                <p className="text-vcard-text-light text-sm leading-relaxed mb-4">{selectedProject.shortDesc}</p>
                <p className="text-vcard-text-muted text-sm leading-relaxed mb-6">{selectedProject.detailedDesc}</p>

                <h4 className="text-foreground text-sm font-semibold mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2 mb-6">
                    {selectedProject.techStack.map((tech) => (
                        <span key={tech} className="bg-secondary text-vcard-gold text-xs px-3 py-1.5 rounded-lg border border-vcard-card-border">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3">
                    {selectedProject.liveDemo !== null ? (
                        <a
                            href={selectedProject.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-vcard-gold text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                        >
                            <ExternalLink className="w-4 h-4" />
                            See in Action
                        </a>
                    ) : (
                        <button
                            onClick={() => setUnavailablePopup("liveDemo")}
                            className="flex items-center gap-2 bg-vcard-gold text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                        >
                            <ExternalLink className="w-4 h-4" />
                            See in Action
                        </button>
                    )}

                    {devCategories.includes(selectedProject.category) &&
                        (selectedProject.githubRepo ? (
                            <a
                                href={selectedProject.githubRepo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-secondary text-vcard-gold px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity border border-vcard-card-border"
                            >
                                <Github className="w-4 h-4" />
                                GitHub Repo
                            </a>
                        ) : (
                            <button
                                onClick={() => setUnavailablePopup("github")}
                                className="flex items-center gap-2 bg-secondary text-vcard-gold px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity border border-vcard-card-border"
                            >
                                <Github className="w-4 h-4" />
                                GitHub Repo
                            </button>
                        ))}
                </div>

                {showPrivatePopup && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 animate-fade-in"
                        onClick={() => setShowPrivatePopup(false)}
                    >
                        <div
                            className="bg-vcard-card border border-vcard-card-border rounded-vcard p-6 max-w-sm mx-4 text-center animate-scale-in"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                                <Lock className="w-6 h-6 text-vcard-gold" />
                            </div>
                            <h3 className="text-foreground text-lg font-semibold mb-2">Private Repository</h3>
                            <p className="text-vcard-text-muted text-sm mb-4">
                                This repository is private and not publicly accessible. Please contact me for access.
                            </p>
                            <button
                                onClick={() => setShowPrivatePopup(false)}
                                className="bg-vcard-gold text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Got it
                            </button>
                        </div>
                    </div>
                )}

                {unavailablePopup === "liveDemo" && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 animate-fade-in"
                        onClick={() => setUnavailablePopup(null)}
                    >
                        <div
                            className="bg-vcard-card border border-vcard-card-border rounded-vcard p-6 max-w-sm mx-4 text-center animate-scale-in"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                                <Lock className="w-6 h-6 text-vcard-gold" />
                            </div>
                            <h3 className="text-foreground text-lg font-semibold mb-2">Demo Not Available</h3>
                            <p className="text-vcard-text-muted text-sm mb-4">
                                Live demo for this project is currently unavailable or temporarily offline. Please check back later or contact me for
                                more information.
                            </p>
                            <button
                                onClick={() => setUnavailablePopup(null)}
                                className="bg-vcard-gold text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Got it
                            </button>
                        </div>
                    </div>
                )}

                {unavailablePopup === "github" && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-background/70 animate-fade-in"
                        onClick={() => setUnavailablePopup(null)}
                    >
                        <div
                            className="bg-vcard-card border border-vcard-card-border rounded-vcard p-6 max-w-sm mx-4 text-center animate-scale-in"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4">
                                <Lock className="w-6 h-6 text-vcard-gold" />
                            </div>
                            <h3 className="text-foreground text-lg font-semibold mb-2">Repository Not Available</h3>
                            <p className="text-vcard-text-muted text-sm mb-4">
                                This repository is private and not publicly accessible. Please contact me for access.
                            </p>
                            <button
                                onClick={() => setUnavailablePopup(null)}
                                className="bg-vcard-gold text-primary-foreground px-6 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                            >
                                Got it
                            </button>
                        </div>
                    </div>
                )}

                {fullscreenImageIndex !== null && selectedProject && (
                    <div
                        className="fixed inset-0 z-50 rounded-md bg-black/70 backdrop-blur-lg flex items-center justify-center animate-fade-in"
                        onClick={closeFullscreenGallery}
                    >
                        <div className="relative w-full h-full flex items-center justify-center">
                            {/* Close Button */}
                            {(() => {
                                const buttonBase =
                                    galleryButtonTheme === "dark"
                                        ? "bg-white/90 text-slate-900 hover:bg-white"
                                        : "bg-black/70 text-white hover:bg-black/80";
                                const iconColor = galleryButtonTheme === "dark" ? "text-slate-900" : "text-white";
                                const counterBg = galleryButtonTheme === "dark" ? "bg-white/80 text-slate-900" : "bg-black/70 text-white";

                                return (
                                    <>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                closeFullscreenGallery();
                                            }}
                                            className={`absolute top-4 right-4 z-10 w-10 h-10 rounded-lg ${buttonBase} flex items-center justify-center transition-colors`}
                                            aria-label="Close gallery"
                                        >
                                            <X className={`w-6 h-6 ${iconColor}`} />
                                        </button>

                                        {/* Main Image */}
                                        <img
                                            src={selectedProject.gallery[fullscreenImageIndex]}
                                            alt={`${selectedProject.title} screenshot ${fullscreenImageIndex + 1}`}
                                            className="max-w-[90vw] max-h-[85vh] object-contain rounded-md"
                                            onClick={(e) => e.stopPropagation()}
                                        />

                                        {/* Previous Button */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                goToPreviousImage();
                                            }}
                                            className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-lg ${buttonBase} flex items-center justify-center transition-colors`}
                                            aria-label="Previous image"
                                        >
                                            <ChevronLeft className={`w-6 h-6 ${iconColor}`} />
                                        </button>

                                        {/* Next Button */}
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                goToNextImage();
                                            }}
                                            className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-lg ${buttonBase} flex items-center justify-center transition-colors`}
                                            aria-label="Next image"
                                        >
                                            <ChevronRight className={`w-6 h-6 ${iconColor}`} />
                                        </button>

                                        {/* Image Counter */}
                                        <div
                                            className={`absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-lg text-sm ${counterBg}`}
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            {fullscreenImageIndex + 1} / {selectedProject.gallery.length}
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="animate-detail-in">
            <SectionTitle>Projects</SectionTitle>

            <div className="flex flex-wrap gap-2 mb-6">
                {portfolioFilters.map((f) => (
                    <button
                        key={f}
                        onClick={() => {
                            playTabSound();
                            setActiveFilter(f);
                        }}
                        className={`px-4 py-1.5 rounded-lg text-xs transition-colors ${
                            activeFilter === f ? "text-vcard-gold" : "text-vcard-text-light hover:text-foreground"
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((p) => (
                    <PortfolioGridThumbnail key={`${p.title}-${p.category}`} src={p.img} alt={p.title} title={p.title} category={p.category} onClick={() => openProject(p)} />
                ))}
            </div>

            <br />

            <center>
                <p className="text-vcard-text-muted text-sm leading-relaxed px-10 lg:px-40">
                    Note: Some confidential nature project are not mentioned. If you have any questions or need to discuss project, {" "}
                    <a
                        href="https://wa.me/923037094963"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-vcard-gold hover:underline"
                    >
                        Get in touch
                    </a>
                </p>
            </center>
        </div>
    );
};

export default PortfolioPage;
