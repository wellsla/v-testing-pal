# features

Ações que o usuário executa, cada uma com sua UI própria.

- `set-lab-status/` — alterar o status de estudo de um lab.

Uma feature pode importar de `entities` e `shared`. Nunca de `widgets`,
`pages` ou `app`. Se a peça não representa uma ação do usuário, ela
provavelmente pertence a `entities` (dado) ou `shared` (genérico).

Exceção: arquivos `.spec.ts` podem importar `@/app/tests/mountWithApp`.
O helper de mount é global por decisão de projeto, e specs são excluídos
do build pelo `tsconfig.app.json`.
