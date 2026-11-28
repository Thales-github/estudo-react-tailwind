import { useState } from 'react'

// Importamos nossos próprios componentes. O caminho './components/Badge.jsx' é
// relativo a ESTE arquivo. Como cada um usa "export default", escolhemos o nome
// na importação (poderia ser outro) — mas mantenha igual ao do arquivo.
import Badge from './components/Badge.jsx'
import Card from './components/Card.jsx'
import Counter from './components/Counter.jsx'
import Alerta from './components/Alerta.jsx'

// Dados fora do componente: esta lista nunca muda, então não precisa de estado
// nem de ficar sendo recriada a cada renderização.
const STACK = [
  { nome: 'React 19', cor: 'brand' },
  { nome: 'Vite 8', cor: 'gray' },
  { nome: 'Tailwind v4', cor: 'green' },
]

export default function App() {
  // O App é o DONO do estado. Os filhos só recebem o valor e as funções.
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 dark:bg-slate-950">
      <div className="mx-auto max-w-2xl space-y-8">
        <header className="space-y-3">
          {/* LISTAS EM REACT: .map() transforma cada item do array em um elemento.
              A prop "key" é obrigatória e precisa ser única e estável — é como o
              React identifica cada item para não redesenhar a lista toda.
              Nunca use o índice do array como key se a lista puder ser reordenada. */}
          <div className="flex flex-wrap gap-2">
            {STACK.map((tec) => (
              <Badge key={tec.nome} color={tec.cor}>
                {tec.nome}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Meu primeiro app
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Agora a tela é feita de componentes pequenos. Veja{' '}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm dark:bg-slate-800">
              src/components/
            </code>{' '}
            e os exercícios em{' '}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 font-mono text-sm dark:bg-slate-800">
              EXERCICIOS.md
            </code>
            .
          </p>
        </header>

        {/* O Card recebe "title" como prop normal, e tudo que está entre as tags
            <Card> ... </Card> chega lá dentro como a prop "children". */}
        <Card title="Estado mora no pai, eventos sobem do filho">
          <Counter
            // label="insetiando"
            count={count}
            // Passamos FUNÇÕES como props. O Counter não sabe o que elas fazem —
            // ele só as chama no clique. Toda a regra fica aqui, no dono do estado.
            onIncrement={() => setCount((c) => c + 1)}
            onReset={() => setCount(0)}
          />

          { count > 5 &&<Alerta tipo="error">O contador passou de 5 cliques! </Alerta>}


          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            O mesmo valor, lido aqui no pai: <strong>{count}</strong>. Como o estado
            é um só, pai e filho nunca ficam fora de sincronia.
          </p>
        </Card>

        {/* O MESMO componente Card, reaproveitado com outro conteúdo.
            É isso que ganhamos ao quebrar a tela em componentes. */}
        <Card title="Dois contadores independentes">
          <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
            Reaproveitar um componente não compartilha estado: cada
            &lt;ContadorIsolado /&gt; abaixo tem o seu próprio useState.
          </p>
          <div className="space-y-3">
            <ContadorIsolado nome="Café" />
            <ContadorIsolado nome="Água" />
          </div>
        </Card>
      </div>
    </main>
  )
}

// Um componente pode viver no mesmo arquivo quando é pequeno e só é usado aqui.
// Este tem estado PRÓPRIO — ao contrário do Counter, que é controlado pelo pai.
// Monte dois na tela e repare: os contadores não se misturam. Cada instância do
// componente tem sua própria "caixinha" de estado.
function ContadorIsolado({ nome }) {
  const [total, setTotal] = useState(0)

  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-100 px-4 py-2 dark:bg-slate-800">
      <span className="font-medium text-slate-700 dark:text-slate-200">{nome}</span>
      <button
        type="button"
        onClick={() => setTotal((t) => t + 1)}
        className="rounded-md bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
      >
        {total}
      </button>
    </div>
  )
}
