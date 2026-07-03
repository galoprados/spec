# Constituição

## Propósito
Estabelecer os princípios inegociáveis que todas as fases seguintes (specify, clarify, plan,
checklist, tasks, analyze, implement, converge) devem obedecer. A constituição é escrita uma vez
por projeto e alterada raramente e de forma deliberada — é o documento de maior autoridade neste
fluxo de trabalho.

## Entrada
{{ARGS}}

## Processo
1. Se já existir uma constituição no caminho de saída abaixo, trate isso como uma emenda: mostre um
   diff do que muda e por quê, e atualize o registro de versão no final do arquivo.
2. Caso contrário, redija os princípios a partir da entrada acima. Cubra, no mínimo:
   - **Princípios de produto** — o que este projeto otimiza e o que ele explicitamente se recusa a
     trocar (ex.: "correção acima de velocidade de entrega", "sem telemetria sem consentimento").
   - **Princípios de engenharia** — nível de testes, política de dependências, postura sobre
     compatibilidade retroativa, expectativas de revisão de código.
   - **Princípios de processo** — como a sequência specify → clarify → plan → checklist → tasks →
     analyze → implement → converge é aplicada neste projeto, e o que significa "concluído" para
     uma fase.
3. Mantenha cada princípio em um parágrafo curto: uma regra, seguida do motivo de ela existir.
   Evite linguagem aspiracional vaga ("seja excelente") — todo princípio deve ser verificável por
   um revisor.
4. Não inclua decisões específicas de funcionalidades aqui. Se a entrada contiver detalhes de
   escopo de uma funcionalidade, encaminhe-os para `specify` e mantenha a constituição agnóstica a
   funcionalidades.

## Saída
Grave o resultado em `.specify/memory/constitution.md` usando este esqueleto:

```markdown
# Constituição do Projeto

## Princípios de Produto
- ...

## Princípios de Engenharia
- ...

## Princípios de Processo
- ...

## Registro de Emendas
- vN — AAAA-MM-DD — resumo da mudança
```

## Salvaguarda
Toda fase seguinte deve ser verificada contra este arquivo antes que sua saída seja aceita. Se a
saída de uma fase posterior conflitar com um princípio aqui, o conflito é resolvido emendando a
constituição explicitamente (com um motivo registrado) — nunca ignorando-o silenciosamente.
