// ─────────────────────────────────────────────────────────────────────────────
// PROPS = os dados que o componente PAI manda para o FILHO.
//
// Quem usa este componente escreve:   <Badge color="green">Pronto</Badge>
// E aqui dentro chegam duas props:    color = "green"  e  children = "Pronto"
//
// A sintaxe { children, color = 'brand' } é DESESTRUTURAÇÃO: em vez de receber
// um objeto chamado props e escrever props.color, já pegamos cada campo pelo
// nome. O "= 'brand'" é o VALOR PADRÃO, usado quando o pai não passa a prop.
// ─────────────────────────────────────────────────────────────────────────────

export default function Badge({ children, color = 'brand' }) {
  // Um objeto comum de JavaScript mapeando o nome da cor para as classes.
  // É assim que se faz "variante de estilo" em Tailwind: nunca monte o nome da
  // classe por concatenação (ex.: `bg-${color}-500`), porque o Tailwind lê o
  // código em busca de classes COMPLETAS para incluir no CSS final.
  const estilos = {
    brand: 'bg-brand/10 text-brand',
    green: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    gray: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
    roxo: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  }

  return (
    // Template literal (crase) para juntar classes fixas + a variante.
    <span
      className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${estilos[color] ?? estilos.brand}}`}
    >
      {/* children é tudo que o pai escreveu ENTRE as tags de abertura e fechamento */}
      {children}
    </span>
  )
}
