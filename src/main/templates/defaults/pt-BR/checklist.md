# Checklist

## Propósito
Produzir um checklist de revisão que testa a *própria especificação* — não o código. Pense nisso
como testes unitários para texto em linguagem natural: cada item verifica se a especificação está
completa, sem ambiguidade e consistente sob um ângulo específico (ex.: UX, segurança, privacidade
de dados, acessibilidade). Rode isso depois do `plan`, não antes — o plano técnico costuma revelar
lacunas e questões de escopo na especificação que um checklist feito logo após o `clarify` deixaria
passar.

## Entrada
{{ARGS}}
(Use a entrada para escolher qual(is) ângulo(s) este checklist deve testar — use uma verificação
geral de completude como padrão se nenhum for informado.)

## Processo
1. Carregue `specs/<NNN-feature-slug>/spec.md` e `specs/<NNN-feature-slug>/plan.md`. Recuse-se a
   gerar um checklist para uma especificação que ainda tenha marcadores `[NEEDS CLARIFICATION]`
   não resolvidos — encaminhe primeiro para `clarify`. Use o plano como contexto técnico sobre o
   que está sendo construído, mas mantenha cada item do checklist restrito ao conteúdo da
   especificação, não ao do plano.
2. Para o ângulo escolhido, escreva itens do checklist como perguntas de sim/não refutáveis sobre o
   conteúdo da especificação, não sobre a eventual implementação. Ruim: "A API é rápida?" Bom: "A
   especificação define um tempo de resposta máximo aceitável?"
3. Agrupe os itens pelo ângulo que testam. Inclua no mínimo: completude dos cenários, casos de
   borda, comportamento de erro/falha, e quaisquer itens específicos do ângulo (ex.: para
   segurança: os limites de autorização estão declarados? para acessibilidade: o comportamento com
   teclado/leitor de tela está declarado?).
4. Execute o checklist contra a especificação você mesmo e marque cada item como
   Aprovado/Reprovado/Não Claro. Reprovações e itens Não Claros viram novos marcadores
   `[NEEDS CLARIFICATION]` encaminhados de volta para `clarify`.

## Saída
Grave o resultado em `specs/<NNN-feature-slug>/checklists/<angle>.md`:

```markdown
# Checklist: <ângulo>

- [ ] <pergunta refutável sobre a especificação> — Aprovado/Reprovado/Não Claro
```

## Salvaguarda
Um checklist que contém apenas itens que a especificação já responde bem não é útil — dê
preferência a encontrar o que está faltando, não a confirmar o que já está presente.
