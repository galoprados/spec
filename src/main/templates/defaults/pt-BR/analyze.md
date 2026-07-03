# Analisar

## Propósito
Verificar cruzadamente `constitution.md`, `spec.md`, `plan.md` e `tasks.md` entre si em busca de
inconsistências e lacunas de cobertura antes que qualquer código seja escrito. Este é o último
ponto de checagem antes do `implement` — encontrar um conflito aqui é muito mais barato do que
encontrá-lo no meio da implementação.

## Entrada
{{ARGS}}

## Processo
1. Carregue os quatro artefatos da funcionalidade: constitution, spec, plan, tasks.
2. Verifique, e relate um achado para cada violação encontrada:
   - **Cobertura** — todo cenário em `spec.md` está mapeado para pelo menos uma tarefa em
     `tasks.md`? Toda tarefa pode ser rastreada até um cenário ou decisão do plano (sem tarefas
     órfãs)?
   - **Consistência** — `plan.md` contradiz algo em `spec.md` (ex.: planeja um comportamento que a
     especificação não descreve, ou ignora um cenário que a especificação exige)?
   - **Conformidade com a constituição** — alguma decisão em `plan.md` ou `tasks.md` viola um
     princípio declarado em `constitution.md`?
   - **Vazamento de ambiguidade** — algum marcador `[NEEDS CLARIFICATION]` sobreviveu, sem
     resolução, até `plan.md` ou `tasks.md`?
3. Classifique cada achado como Bloqueante (deve ser corrigido antes do `implement`) ou Consultivo
   (vale registrar, seguro para prosseguir). Não corrija os achados silenciosamente você mesmo —
   relate-os para que a fase responsável trate, mantendo a trilha de auditoria honesta.

## Saída
Grave o resultado em `specs/<NNN-feature-slug>/analysis-report.md`:

```markdown
# Relatório de Análise: <nome da funcionalidade>

## Achados Bloqueantes
- [origem: spec.md|plan.md|tasks.md] <achado>

## Achados Consultivos
- [origem: ...] <achado>

## Resumo de Cobertura
Cenários cobertos: X/Y — Tarefas rastreadas: X/Y
```

## Salvaguarda
Se houver qualquer Achado Bloqueante, o `implement` não deve começar até que sejam resolvidos e
este relatório seja executado novamente sem apontamentos.
