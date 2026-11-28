# projetoReact1

Aplicação React 19 com Vite 8 (HMR), estilizada com Tailwind CSS v4 e lint via Oxlint.

## Stack

| Peça | Versão | Papel |
|---|---|---|
| React | 19.3 | Biblioteca de UI |
| Vite | 8.3 | Dev server com HMR e bundler de produção |
| Tailwind CSS | 4.3 | Framework CSS utilitário (via `@tailwindcss/vite`) |
| Oxlint | 1.90 | Linter |

## Requisitos

- **Node.js 20.19+ ou 22.12+** (exigência do Vite 8)
- O projeto vive dentro do **WSL (Ubuntu)**, em `~/ProjetosPessoais/projetoReact1`
- O Node do WSL é gerenciado por **nvm** (versão padrão atual: v20.20.2)

> **Importante — rode sempre com o Node do WSL.** Chamar o `npm` do Windows apontando para o
> caminho de rede do WSL quebra a instalação: os links de `node_modules/.bin` são symlinks
> Linux e o npm do Windows falha com `EISDIR`.

## Como subir o projeto

Abra o terminal do Ubuntu (WSL) e rode:

### 1. Instalar as dependências (primeira vez, ou quando o `package.json` mudar)

```bash
cd ~/ProjetosPessoais/projetoReact1
npm install
```

### 2. Rodar em modo desenvolvimento

```bash
npm run dev
```

O Vite sobe em **http://localhost:5173**. Com WSL2, esse endereço normalmente já funciona no
navegador do Windows. Se não abrir, exponha na rede e use o IP do WSL (`hostname -I`):

```bash
npm run dev -- --host
```

### 3. Build de produção

```bash
npm run build
```

A saída fica em `dist/`.

### 4. Pré-visualizar o build

```bash
npm run preview
```

Serve o conteúdo de `dist/` em **http://localhost:4173**.

### 5. Lint

```bash
npm run lint
```

## Rodando a partir do Windows (PowerShell)

Para disparar sem abrir o terminal do Ubuntu, use `bash -ic` (shell **interativo**) — é o que
carrega o nvm e, com ele, o `node`/`npm` do Linux:

```powershell
wsl -d Ubuntu -- bash -ic "cd ~/ProjetosPessoais/projetoReact1 && npm run dev"
```

> Com `bash -lc` (login, não interativo) o nvm não é carregado, o `node` não é encontrado e o
> `npm` acaba resolvendo para o binário do Windows — que é exatamente o cenário de `EISDIR`.

## Scripts disponíveis

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento com HMR (porta 5173) |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente (porta 4173) |
| `npm run lint` | Roda o Oxlint sobre o projeto |

## Estilos — Tailwind CSS v4

O Tailwind entra como **plugin do Vite**, não como etapa de PostCSS, e **não existe
`tailwind.config.js`**: na v4 a configuração vive no próprio CSS.

Dois pontos de ligação, só isso:

1. `vite.config.js` registra o plugin:

   ```js
   import tailwindcss from '@tailwindcss/vite'
   import react from '@vitejs/plugin-react'
   import { defineConfig } from 'vite'

   export default defineConfig({
     plugins: [react(), tailwindcss()],
   })
   ```

2. `src/index.css` importa o Tailwind e define o tema no bloco `@theme`:

   ```css
   @import 'tailwindcss';

   @theme {
     --color-brand: oklch(0.55 0.2 295);
     --color-brand-dark: oklch(0.45 0.2 295);
     --font-sans: 'Inter', system-ui, sans-serif;
   }
   ```

Cada variável do `@theme` gera utilitários automaticamente: `--color-brand` vira `bg-brand`,
`text-brand`, `border-brand`, `ring-brand` etc. Para customizar o tema, edite esse bloco — não
é preciso arquivo de config.

O `src/index.css` é importado uma única vez, em `src/main.jsx`. Não importe o Tailwind em
outros arquivos.

Modo escuro funciona pelo prefixo `dark:` e segue a preferência do sistema operacional
(`prefers-color-scheme`) por padrão.

Referência: https://tailwindcss.com/docs

## Estrutura

```
projetoReact1/
├── index.html              # HTML de entrada (carrega src/main.jsx)
├── vite.config.js          # Plugins do Vite: react() + tailwindcss()
├── .oxlintrc.json          # Regras do Oxlint
├── EXERCICIOS.md           # Exercícios guiados de props e componentes
├── public/                 # Arquivos estáticos servidos como estão
└── src/
    ├── main.jsx            # Ponto de entrada do React (importa index.css)
    ├── App.jsx             # Componente raiz: dono do estado, monta a tela
    ├── index.css           # @import do Tailwind + tema (@theme)
    └── components/
        ├── Badge.jsx       # Selo com variante de cor (props + children)
        ├── Card.jsx        # Moldura reutilizável (children)
        └── Counter.jsx     # Controlado: recebe dados, devolve eventos
```

O `App.jsx` guarda o estado e passa para os filhos por **props**; os filhos
avisam de volta por props que são funções (`onIncrement`, `onReset`). Os
exercícios em [EXERCICIOS.md](./EXERCICIOS.md) praticam exatamente esse padrão.

Sugestão de pastas conforme o projeto crescer, dentro de `src/`:

```
pages/        # uma pasta/arquivo por tela
hooks/        # hooks próprios (useFetch, useAuth)
services/     # chamadas HTTP
```

## Solução de problemas

| Sintoma | O que fazer |
|---|---|
| `EISDIR: illegal operation on a directory` no `npm install` | Você rodou o npm do Windows no caminho do WSL. Rode dentro do WSL (ou com `bash -ic`) |
| `node: command not found` via `wsl -d Ubuntu` | Use `bash -ic` em vez de `bash -lc`, para o nvm ser carregado |
| `vite: not found` | Refaça o `npm install` dentro do WSL |
| Classes do Tailwind não aplicam | Confirme o `tailwindcss()` no `vite.config.js` e o `@import 'tailwindcss'` no `src/index.css`; reinicie o dev server |
| `http://localhost:5173` não abre no Windows | Suba com `npm run dev -- --host` e use o IP do WSL (`hostname -I`) |
| Porta 5173 ocupada | `npm run dev -- --port 3000` |
| Erro de versão do Node | `nvm use 22` (ou instale Node 20.19+) |

## Notas

- Plugin React usado: [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) (Oxc).
  A alternativa é [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) (SWC).
- O React Compiler **não** está habilitado, por causa do impacto no tempo de dev e de build.
  Para ativar, veja a [documentação](https://react.dev/learn/react-compiler/installation).
- Para uma aplicação de produção, considere migrar para TypeScript com regras de lint
  type-aware — veja o [template TS](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts).
