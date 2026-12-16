export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-3xl font-semibold tracking-tight">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
