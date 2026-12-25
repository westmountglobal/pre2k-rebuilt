export function LegalArticle({
  kicker,
  title,
  children,
}: {
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="shell py-12">
      <p className="kicker">{kicker}</p>
      <h1 className="display mt-3 text-4xl text-white md:text-5xl">{title}</h1>
      <div className="hairline mt-4" />
      <div className="prose-editorial mt-8 max-w-3xl space-y-4">{children}</div>
    </main>
  );
}
