import SectionTitle from "@/components/SectionTitle";
import { BookOpen, Briefcase, Download } from "lucide-react";
import { education, experience, resumeDownloadUrl, type TimelineEntry } from "@/data/portfolio-data";

const ResumePage = () => (
  <>
    <SectionTitle>Resume</SectionTitle>

    {/* Education */}
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
          <BookOpen className="w-4 h-4 text-vcard-gold" />
        </div>
        <h3 className="text-foreground text-lg font-semibold">Education</h3>
      </div>
      <div className="ml-4 border-l-2 border-vcard-separator pl-6 space-y-6">
        {education.map((item) => (
          <TimelineItem key={item.title} {...item} />
        ))}
      </div>
    </div>

    {/* Experience */}
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
          <Briefcase className="w-4 h-4 text-vcard-gold" />
        </div>
        <h3 className="text-foreground text-lg font-semibold">Experience</h3>
      </div>
      <div className="ml-4 border-l-2 border-vcard-separator pl-6 space-y-6">
        {experience.map((item) => (
          <TimelineItem key={item.title} {...item} />
        ))}
      </div>
    </div>

    {/* Download CV */}
    <a
      href={resumeDownloadUrl}
      download
      className="inline-flex items-center gap-2 bg-vcard-gold text-primary-foreground px-6 py-3 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
    >
      <Download className="w-4 h-4" />
      Download CV
    </a>
  </>
);

const TimelineItem = ({ title, place, period, desc }: TimelineEntry) => (
  <div className="relative">
    <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-vcard-gold" />
    <h4 className="text-foreground text-md font-semibold capitalize">{place}</h4>
    <h4 className="text-foreground text-sm capitalize opacity-40">{title}</h4>
    <span className="text-vcard-gold text-xs font-light">{period}</span>
    <p className="text-vcard-text-muted text-xs leading-relaxed mt-2">{desc}</p>
  </div>
);

export default ResumePage;
