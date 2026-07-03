# Tarefas

## Propósito
Dividir o plano aprovado em tarefas pequenas, ordenadas e verificáveis de forma independente, que
possam ser executadas (por um humano ou pelo `implement`) uma de cada vez, com dependências claras
entre elas.

## Entrada
{{ARGS}}

## Processo
1. Carregue `specs/<NNN-feature-slug>/plan.md`. Recuse-se a dividir um plano que ainda tenha
   trade-offs não resolvidos ou conflitos com a constituição anotados nele.
2. Decomponha o plano em tarefas de forma que cada tarefa:
   - Produza uma unidade de mudança revisável (aproximadamente o trabalho de um commit).
   - Declare suas dependências de outras tarefas por ID, para que tarefas independentes possam ser
     paralelizadas.
   - Tenha uma definição de pronto explícita e verificável (um teste a passar, um comportamento a
     observar).
3. Ordene as tarefas de forma que peças fundamentais/compartilhadas (modelo de dados, utilitários
   compartilhados, contratos) venham antes das funcionalidades que as consomem, e que os testes de
   um comportamento sejam introduzidos no máximo na tarefa que o implementa.
4. Mantenha as tarefas pequenas o suficiente para que refazer uma tarefa que falhou seja barato —
   se a descrição de uma tarefa precisar de "e" mais de uma vez, considere dividi-la.

## Saída
Grave o resultado em `specs/<NNN-feature-slug>/tasks.md`:

```markdown
# Tarefas: <nome da funcionalidade>

- [ ] T001 — <tarefa> (depende de: nenhuma) — pronto quando: <verificação>
- [ ] T002 — <tarefa> (depende de: T001) — pronto quando: <verificação>
```

## Salvaguarda
Não inclua tarefas que não possam ser rastreadas até um cenário em `spec.md` ou uma decisão em
`plan.md` — tarefas não rastreáveis são aumento de escopo e pertencem a uma proposta separada.
