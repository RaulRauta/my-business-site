import "./matrita-type-polish.css";
import "./matrita-motion-polish.css";
import "./matrita-finish.css";

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang: routeLang } = await params;
  const lang = routeLang === "en" ? "en" : "ro";

  return (
    <div lang={lang} className="min-h-screen text-white">
      {children}
    </div>
  );
}
