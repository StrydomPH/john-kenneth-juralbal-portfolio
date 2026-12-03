import SplitSection from "@/components/SplitSection";
import { bio, credentials } from "@/data/about";

export default function About() {
  return (
    <SplitSection id="about" title="About">
      <p className="text-muted max-w-prose text-[17px] leading-[1.7]">{bio}</p>
      <div className="grid gap-3 md:grid-cols-2">
        {credentials.map((item) => (
          <div
            key={item.label}
            className="border-border bg-surface rounded-[14px] border p-[18px]"
          >
            <h3 className="text-muted font-sans text-xs font-semibold tracking-[0.06em] uppercase">
              {item.label}
            </h3>
            <p className="mt-2 font-semibold">{item.title}</p>
            <p className="text-muted mt-1 text-[15px] leading-[1.45]">
              {item.details}
            </p>
          </div>
        ))}
      </div>
    </SplitSection>
  );
}
