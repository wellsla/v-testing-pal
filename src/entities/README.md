# entities

Conceitos de domínio da aplicação e o estado que pertence a eles.

- `lab/` — o que é um lab: tipos, registry (fonte única) e agrupamento.
- `lab-progress/` — o progresso de estudo de cada lab, com persistência.

Uma entity **não** importa de `features`, `widgets`, `pages` ou `app`.
Os specs de `entities` também não precisam: função pura e store não exigem
mount. Onde o mount é necessário, o projeto abre uma exceção documentada
para `@/app/tests/mountWithApp` — veja `src/features/README.md`.
