// ─────────────────────────────────────────────────────────────────────────────
// A LIÇÃO MAIS IMPORTANTE DESTE ARQUIVO:
//
// Este componente NÃO tem useState. Ele não guarda nada e não decide nada —
// apenas DESENHA o que recebe e AVISA o pai quando o usuário clica.
//
//   dados descem  (count)                     via props normais
//   eventos sobem (onIncrement, onReset)      via props que são FUNÇÕES
//
// Props são SOMENTE LEITURA. O filho nunca pode escrever "count = count + 1".
// Quem é dono do estado é o pai (App.jsx), então quem muda o estado é o pai.
// O filho só grita "clicaram em mim!" chamando a função que o pai mandou.
//
// Um componente assim, sem estado próprio, é chamado de "componente controlado"
// ou "componente de apresentação" — é fácil de reusar e de testar.
// ─────────────────────────────────────────────────────────────────────────────

export default function Counter({ label = "cafunga", count, onIncrement, onReset }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <button
        type="button"
        // onIncrement é uma função que veio de fora, por props.
        // Note que aqui NÃO precisa de () => ... : já temos a função pronta,
        // basta entregá-la ao onClick. Escrever onIncrement() executaria agora.
        onClick={onIncrement}
        className="rounded-lg bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-dark focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:outline-none dark:focus:ring-offset-slate-900"
      >
        {label} {count} {count === 1 ? 'vez' : 'vezes'}
      </button>

      <button
        type="button"
        onClick={onReset}
        // disabled recebe um BOOLEANO calculado: o botão Zerar fica desativado
        // quando já está em zero. Lógica dentro de {} , como qualquer valor JSX.
        disabled={count === 0}
        className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        Zerar
      </button>
    </div>
  )
}
