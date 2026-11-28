# Exercícios — props e componentes

Faça na ordem. Deixe `npm run dev` rodando: cada vez que você salvar, a página
atualiza sozinha (HMR) e você vê o resultado na hora.

```bash
cd ~/ProjetosPessoais/projetoReact1
npm run dev
```

Arquivos que você vai mexer:

```
src/App.jsx                 # o pai: guarda o estado e monta a tela
src/components/Badge.jsx    # props simples + valor padrão + children
src/components/Card.jsx     # children (moldura reutilizável)
src/components/Counter.jsx  # recebe dados e devolve eventos (sem estado próprio)
```

---

## Os três conceitos que estes arquivos ensinam

1. **Props descem.** O pai passa dados para o filho como atributos:
   `<Counter count={count} />`. O filho recebe e só lê.
2. **Props são somente leitura.** O filho **nunca** altera uma prop. Se precisa
   mudar algo, pede ao pai.
3. **Eventos sobem.** O pai passa uma *função* como prop
   (`onIncrement={() => setCount(...)}`), e o filho a chama no clique. O estado
   continua no pai, e os dois nunca ficam fora de sincronia.

> Isso tem nome: **"state lives in the parent"** (ou *lifting state up*). É o
> padrão que você vai repetir em todo projeto React.

---

## Exercício 1 — Passar uma prop nova (fácil)

No `App.jsx`, o `<Counter>` recebe `label="Cliquei"`. Troque por outro texto e
veja o botão mudar.

Depois, no `Counter.jsx`, dê um **valor padrão** a essa prop, como o `Badge` faz
com `color`:

```jsx
export default function Counter({ label = 'Contei', count, onIncrement, onReset }) {
```

Agora remova o `label=` do `App.jsx` e confirme que o padrão entra em cena.

**O que você aprende:** props são a interface do componente; valor padrão evita
`undefined` quando o pai esquece de passar.

---

## Exercício 2 — Usar o Badge em outro lugar (fácil)

Dentro do primeiro `<Card>`, adicione um `<Badge>` que mostre o valor do
contador. Dica: `{count}` funciona dentro do Badge porque ele é `children`.

```jsx
<Badge color="green">Total: {count}</Badge>
```

Depois teste passar uma cor que **não existe** no objeto `estilos`, como
`color="roxo"`. A página vai quebrar o estilo (o valor vira `undefined`).
Conserte adicionando `roxo` ao objeto `estilos` no `Badge.jsx`.

**O que você aprende:** um componente só aceita as variantes que ele declarou.

---

## Exercício 3 — Criar seu primeiro componente do zero (médio)

Crie `src/components/Alerta.jsx`:

```jsx
export default function Alerta({ tipo = 'info', children }) {
  const estilos = {
    info: 'border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-200',
    erro: 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-200',
  }

  return (
    <div className={`rounded-lg border p-4 text-sm ${estilos[tipo]}`}>
      {children}
    </div>
  )
}
```

Importe no `App.jsx` e use dentro de um `<Card>`:

```jsx
<Alerta tipo="erro">Passou de 5 cliques!</Alerta>
```

**O que você aprende:** criar, exportar, importar e usar um componente novo.

---

## Exercício 4 — Renderização condicional (médio)

Faça o `<Alerta>` do exercício 3 aparecer **somente quando** `count` for maior
que 5. Use o `&&`, como o `Card.jsx` faz com o `title`:

```jsx
{count > 5 && <Alerta tipo="erro">Passou de 5 cliques!</Alerta>}
```

Depois troque por um ternário, que mostra uma coisa **ou** outra:

```jsx
{count > 5
  ? <Alerta tipo="erro">Passou de 5!</Alerta>
  : <Alerta tipo="info">Clique mais algumas vezes.</Alerta>}
```

**O que você aprende:** `&&` para "mostre só às vezes", ternário para "mostre A
ou B". Não existe `if` dentro do JSX.

---

## Exercício 5 — Listas com .map() (médio)

No `App.jsx`, acrescente um item ao array `STACK`:

```js
{ nome: 'Oxlint', cor: 'gray' },
```

Salve e veja o selo novo aparecer **sem você mexer no JSX**. Isso é o `.map()`
trabalhando: a tela é função dos dados.

Agora, de propósito, remova o `key={tec.nome}` do `<Badge>`. Abra o console do
navegador (F12) e leia o aviso do React. Depois devolva a `key`.

**O que você aprende:** por que a `key` existe — é como o React identifica cada
item da lista entre duas renderizações.

---

## Exercício 6 — Estado compartilhado vs. estado próprio (difícil)

No segundo Card existem dois `<ContadorIsolado />`. Cada um tem o seu `useState`,
então os números são independentes.

Faça o contrário: crie no `App.jsx` um estado único

```jsx
const [totalGeral, setTotalGeral] = useState(0)
```

e passe para os dois `ContadorIsolado` o valor e a função de incremento por
props (como o `Counter` já recebe). Remova o `useState` de dentro do
`ContadorIsolado`. Agora clicar em "Café" muda o número do "Água" também.

**O que você aprende:** a decisão de onde colocar o estado é o que define o
comportamento. Estado no filho = independente; estado no pai = compartilhado.
A regra prática: coloque o estado no **ancestral comum mais próximo** de todos os
componentes que precisam dele.

---

## Exercício 7 — Quebrar o header em componente (difícil)

Mova o `<header>` do `App.jsx` para `src/components/Header.jsx`, recebendo
`titulo`, `descricao` e a lista `stack` por props. O `App.jsx` deve ficar assim:

```jsx
<Header titulo="Meu primeiro app" descricao="..." stack={STACK} />
```

**O que você aprende:** refatorar JSX em componente é só "recortar e receber por
props o que variava". É o movimento que você mais vai repetir em React.

---

## Checagem final

```bash
npm run lint    # deve dizer "Found 0 warnings and 0 errors"
npm run build   # deve terminar com "built in ..."
```

Se a página ficar em branco, abra o console do navegador (F12) — o erro em
vermelho quase sempre diz a linha e o arquivo.

## Erros clássicos de iniciante (vale decorar)

| Erro | Causa |
|---|---|
| `Objects are not valid as a React child` | Você colocou um objeto em `{}`. Imprima um campo: `{tec.nome}`, não `{tec}` |
| Laço infinito / página travada | Escreveu `onClick={minhaFuncao()}` em vez de `onClick={minhaFuncao}` |
| `Each child in a list should have a unique "key"` | Faltou `key` no `.map()` |
| Clica e nada acontece | Alterou a variável direto (`count = 1`) em vez de usar `setCount` |
| Classe do Tailwind não funciona | Nome montado por concatenação (`bg-${cor}-500`). Use classes completas |
| `... is not defined` | Esqueceu de importar o componente no topo do arquivo |
