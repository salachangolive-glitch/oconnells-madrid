import { LangAttr } from "@/components/LangAttr";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LangAttr lang="it" />
      {children}
    </>
  );
}
