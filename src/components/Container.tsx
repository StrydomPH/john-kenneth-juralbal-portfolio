// Shared content width (00-overview.md: max-w-[1120px], px-5 on phones,
// md:px-6 from 768px up). Header, Footer and every page section wrap their
// content in this instead of repeating the same three classes everywhere.
export default function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1120px] px-5 md:px-6">{children}</div>;
}
