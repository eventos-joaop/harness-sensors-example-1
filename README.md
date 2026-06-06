# sensors-example — Fastify + Husky + Linters + Type-check

API Fastify simples (sensores e leituras, em memória) configurada com **husky**,
**ESLint**, **Prettier** e **type-check (tsc)**, todos disparados por **git hooks**.

## Stack

- **Fastify** (TypeScript)
- **ESLint 9** (flat config) + **typescript-eslint**
- **Prettier** (+ `eslint-config-prettier` para não brigar com o ESLint)
- **tsc** para type-check
- **husky** (git hooks) + **lint-staged** + **commitlint** (Conventional Commits)

## Qual hook dispara cada coisa (e por quê)

| Hook           | Roda                                                 | Por quê                                                                             |
| -------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------- |
| **pre-commit** | `lint-staged` → ESLint `--fix` + Prettier nos staged | Rápido, por-arquivo. Corrige estilo/lint antes do commit sem travar o fluxo.        |
| **commit-msg** | `commitlint --edit`                                  | Valida a _mensagem_ do commit — único hook que recebe a mensagem.                   |
| **pre-push**   | `npm run typecheck` + `npm run lint`                 | Pesado/global. Roda 1x antes do push, barrando erro de tipo/lint que passou batido. |

> O **type-check** fica no **pre-push**, não no pre-commit, porque o `tsc` analisa
> o projeto inteiro e seria lento demais a cada commit.

## Instalação

```bash
cd sensors-example
git init          # husky precisa de um repositório git
npm install       # o script "prepare" roda o husky automaticamente
```

> O `npm install` executa o script `prepare` (`husky`), que ativa a pasta `.husky/`.
> Os arquivos de hook já estão versionados em `.husky/`.

## Rodar

```bash
npm run dev       # desenvolvimento (tsx watch)
npm run build     # compila para dist/
npm start         # roda o build
```

Servidor em `http://localhost:3000`.

## Scripts

| Script              | Ação                            |
| ------------------- | ------------------------------- |
| `npm run lint`      | ESLint no projeto todo          |
| `npm run lint:fix`  | ESLint com `--fix`              |
| `npm run format`    | Prettier escrevendo os arquivos |
| `npm run typecheck` | `tsc --noEmit`                  |

## Endpoints

- `GET  /health`
- `GET  /sensors`
- `GET  /sensors/:id`
- `POST /sensors` — `{ "name": "Sala", "type": "temperature", "unit": "C", "location": "Andar 1" }`
- `POST /sensors/:id/readings` — `{ "value": 23.5 }`
- `GET  /sensors/:id/readings`

### Exemplo (curl)

```bash
curl -X POST http://localhost:3000/sensors \
  -H "Content-Type: application/json" \
  -d '{"name":"Sala","type":"temperature","unit":"C","location":"Andar 1"}'
```

## Testando os hooks

```bash
git add .
git commit -m "mensagem invalida"     # bloqueado pelo commit-msg (commitlint)
git commit -m "feat: primeiro commit" # passa pelo pre-commit (lint-staged) e commit-msg
git push                              # dispara pre-push (typecheck + lint)
```
