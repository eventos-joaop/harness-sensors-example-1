# Agents

## Regras para features grandes

Sempre que implementar uma feature grande (nova rota, novo módulo, refatoração de store/types), execute obrigatoriamente:

### 1. Typecheck

```bash
npm run typecheck
```

Garante que não há erros de tipagem no projeto. Deve passar sem erros antes de qualquer commit.

### 2. Testes

```bash
npm test
```

Execute todos os testes e confirme que nenhum quebrou. Se o projeto ainda não tiver testes para a feature nova, escreva-os antes de considerar a feature concluída.

---

## Critério para "feature grande"

Considere uma feature grande quando ela:

- Adiciona ou remove uma rota da API
- Modifica os tipos em `src/types.ts`
- Altera a lógica do store em `src/store.ts`
- Envolve mais de um arquivo modificado ao mesmo tempo

Para mudanças pequenas (correção de typo, ajuste de formato), o typecheck via `lint-staged` no pre-commit já é suficiente.
