import SplitSection from "@/components/SplitSection";
import { skillGroups } from "@/data/skills";

// Style comes from each group's data (variant), not a name check in the
// markup — 07-skills.md: "The style comes from the group's data, not a
// special case in the markup."
const tagStyles = {
  using: "border-border text-text border bg-transparent",
  learning: "border-accent bg-chip text-pill-text border border-dashed",
} as const;

export default function Skills() {
  return (
    <SplitSection id="skills" title="Skills">
      {skillGroups.map((group) => (
        <div key={group.name} className="flex flex-col gap-2">
          <h3 className="text-muted font-sans text-[13px] font-semibold tracking-[0.05em] uppercase">
            {group.name}
          </h3>
          <ul className="flex flex-wrap gap-1.5">
            {group.items.map((item) => (
              <li
                key={item}
                className={`rounded-md px-3 py-[7px] text-[15px] ${tagStyles[group.variant]}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </SplitSection>
  );
}
