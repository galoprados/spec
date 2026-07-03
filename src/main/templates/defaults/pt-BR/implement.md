# Implementar

## Propósito
Executar as tarefas em `tasks.md`, na ordem de dependência, produzindo o código/comportamento real
que a especificação descreve — permanecendo dentro dos limites já definidos por `plan.md` e
`constitution.md`.

## Entrada
{{ARGS}}

## Processo
1. Confirme que `specs/<NNN-feature-slug>/analysis-report.md` não tem Achados Bloqueantes não
   resolvidos. Se tiver, ou se o arquivo ainda não existir, pare e encaminhe de volta para
   `analyze`.
2. Percorra `tasks.md` na ordem de dependência. Para cada tarefa:
   - Implemente apenas o que a definição de pronto daquela tarefa exige — resista a incluir
     limpezas não relacionadas ou escopo de tarefas futuras.
   - Verifique se a checagem de pronto da tarefa realmente passa antes de marcá-la como concluída.
   - Marque a caixa daquela tarefa em `tasks.md` (`- [x]`) para que o progresso fique visível e
     retomável.
3. Se uma tarefa se mostrar impossível como está escrita (o plano deixou passar algo), pare e
   relate isso em vez de improvisar uma solução alternativa silenciosa — isso é uma lacuna de
   `plan`/`tasks`, não um detalhe de implementação a ser contornado.
4. Quando todas as tarefas estiverem marcadas, faça uma passagem final pelos cenários de
   `spec.md` para confirmar que cada um está de fato satisfeito de ponta a ponta, não apenas que
   sua tarefa foi marcada.

## Saída
- Código/comportamento funcional que satisfaz as tarefas.
- `specs/<NNN-feature-slug>/tasks.md` atualizado com as caixas marcadas conforme o trabalho é
  concluído.
- Uma nota curta de conclusão anexada a `specs/<NNN-feature-slug>/plan.md` (ou um novo `notes.md`)
  listando quaisquer desvios do plano e o motivo.

## Salvaguarda
Nunca marque uma tarefa como concluída porque "deveria funcionar" — a checagem de pronto definida
em `tasks.md` deve ser observada passando de fato. Se a constituição ou o plano e o código-base
real divergirem, pare e exponha isso em vez de escolher um lado silenciosamente.
