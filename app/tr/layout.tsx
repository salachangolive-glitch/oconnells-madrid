import { LangAttr } from "@/components/LangAttr";

export default function TrLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LangAttr lang="tr" />
      {children}
    </>
  );
}
