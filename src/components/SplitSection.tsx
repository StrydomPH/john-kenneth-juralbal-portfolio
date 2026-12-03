import Container from "@/components/Container";

// Shared by About (spec 06) and Skills (spec 07): a heading in a narrow
// left column and content in a wide right one on desktop, heading above
// content on phones. The 999 grow factor on the content div (not a media
// query) is what flips the layout — a 240px-min heading can't sit beside
// a 520px-min content div below ~864px, so it wraps there on its own.
export default function SplitSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-11 md:py-[88px]">
      <Container>
        <div className="flex flex-wrap gap-x-14 gap-y-5">
          <div className="flex-[1_1_240px]">
            <h2 className="text-[26px] tracking-[-0.01em] md:text-4xl">
              {title}
            </h2>
          </div>
          <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-5">
            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
