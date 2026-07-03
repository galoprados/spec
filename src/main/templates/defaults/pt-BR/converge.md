# Convergir

## Propósito
Verificar a implementação que já existe contra `spec.md`, `plan.md` e `tasks.md`, e fechar
qualquer lacuna entre o que foi construído e o que foi pedido. Isso é um laço, não uma fase de
passo único: rode `converge`, depois rode `implement` de novo nas tarefas novas que ele adicionar,
e repita até que `converge` não encontre mais nada para adicionar.

## Entrada
{{ARGS}}

## Processo
1. Carregue `specs/<NNN-feature-slug>/spec.md`, `plan.md` e `tasks.md`, e inspecione o estado atual
   real do código dessa funcionalidade — não apenas o que `tasks.md` afirma estar concluído.
2. Para cada cenário em `spec.md`, verifique se ele está de fato satisfeito pelo código como está
   hoje, não apenas que sua tarefa foi marcada.
3. Para cada decisão em `plan.md`, verifique se a implementação realmente a reflete (arquitetura,
   modelo de dados, contratos) — sinalize qualquer desvio.
4. Para tudo que estiver faltando, incompleto ou desviado, acrescente novas tarefas a `tasks.md`
   usando o mesmo formato e sequência de IDs de `tasks`, cada uma com uma checagem de pronto clara.
   Não corrija a lacuna você mesmo aqui — `converge` encontra e registra o trabalho, `implement`
   executa o trabalho.
5. Se nada estiver faltando, diga isso explicitamente e encerre o laço.

## Saída
Atualize `specs/<NNN-feature-slug>/tasks.md` no próprio arquivo, acrescentando as novas tarefas
encontradas:

```markdown
- [ ] T0NN — <tarefa que fecha a lacuna> (depende de: ...) — pronto quando: <verificação>
```

## Salvaguarda
Nunca declare convergência atingida enquanto um cenário em `spec.md` estiver insatisfeito ou uma
decisão do plano não estiver implementada — um otimista "parece pronto" é exatamente a falha que
esta fase existe para capturar.
