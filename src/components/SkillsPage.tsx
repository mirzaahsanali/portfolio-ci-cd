import SectionTitle from "@/components/SectionTitle";
import { Wrench, Cpu } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { skills, techStack, tools } from "@/data/portfolio-data";
import { useClickSound } from "@/hooks/use-click-sound";

const IconCard = ({ name, icon, onClickSound }: { name: string; icon: string; onClickSound: () => void }) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <button 
        onClick={onClickSound}
        className="w-14 h-14 rounded-xl bg-secondary border border-vcard-card-border flex items-center justify-center hover:border-vcard-gold/30 transition-all hover:scale-110 cursor-pointer"
        aria-label={`${name} tech`}
      >
        <img src={icon} alt={name} className="w-8 h-8" loading="lazy" />
      </button>
    </TooltipTrigger>
    <TooltipContent>
      <p>{name}</p>
    </TooltipContent>
  </Tooltip>
);

const SkillsPage = () => {
  const { playClickSound } = useClickSound();
  return (
    <>
      <SectionTitle>Skills</SectionTitle>

      {/* My Skills */}
      <div className="mb-8">
        <h3 className="text-foreground text-lg font-semibold mb-4">My skills</h3>
        <div className="space-y-5">
          {skills.map((skill) => (
            <ProgressBar key={skill.name} name={skill.name} value={skill.value} />
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
            <Cpu className="w-4 h-4 text-vcard-gold" />
          </div>
          <h3 className="text-foreground text-lg font-semibold">Tech Stack</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {techStack.map((tech) => (
            <IconCard key={tech.name} name={tech.name} icon={tech.icon} onClickSound={playClickSound} />
          ))}
        </div>
      </div>

      {/* Tools */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
            <Wrench className="w-4 h-4 text-vcard-gold" />
          </div>
          <h3 className="text-foreground text-lg font-semibold">Tools</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {tools.map((tool) => (
            <IconCard key={tool.name} name={tool.name} icon={tool.icon} onClickSound={playClickSound} />
          ))}
        </div>
      </div>
    </>
  );
};

const ProgressBar = ({ name, value }: { name: string; value: number }) => (
  <div>
    <div className="flex justify-between text-sm mb-2">
      <span className="text-foreground font-light">{name}</span>
      <span className="text-vcard-text-light font-light">{value}%</span>
    </div>
    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
      <div
        className="h-full bg-vcard-gold rounded-full progress-fill"
        style={{ "--progress-width": `${value}%`, width: `${value}%` } as React.CSSProperties}
      />
    </div>
  </div>
);

export default SkillsPage;
