// ─────────────────────────────────────────────────────────────────────────────
// A prop "children" é especial: ela não é passada como atributo, e sim como
// o CONTEÚDO entre as tags. Isso transforma o componente em uma "moldura"
// reutilizável — você define a casca aqui e o recheio vem de fora.
//
//   <Card title="Olá">          <- title é prop normal
//     <p>qualquer coisa</p>     <- isto é children
//   </Card>
// ─────────────────────────────────────────────────────────────────────────────

export default function Card({ title, children }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      {/* RENDERIZAÇÃO CONDICIONAL com &&:
          "se title existir, mostre o <h2>; se não, não mostre nada".
          É o jeito padrão de dizer "mostre isso só às vezes" dentro do JSX. */}
      {title && (
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
          {title}
        </h2>
      )}

      {children}
    </section>
  )
}
