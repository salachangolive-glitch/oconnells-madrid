import { LangAttr } from "@/components/LangAttr";

export default function CaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LangAttr lang="ca" />
      {children}
    </>
  );
}