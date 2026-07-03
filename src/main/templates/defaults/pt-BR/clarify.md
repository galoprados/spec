# Esclarecer

## Propósito
Zerar todo marcador `[NEEDS CLARIFICATION]` na especificação por meio de perguntas estruturadas,
uma de cada vez — antes de qualquer planejamento técnico começar. Esclarecer depois do `plan` é
caro, pois invalida decisões subsequentes; esclarecer agora é barato.

## Entrada
{{ARGS}}

## Processo
1. Carregue `specs/<NNN-feature-slug>/spec.md`. Se não existir, pare e informe isso — `clarify` não
   pode ser executado antes de `specify`.
2. Extraia todo marcador `[NEEDS CLARIFICATION: ...]`, além de qualquer ambiguidade que você notar
   mesmo que não tenha sido sinalizada (cenários conflitantes, termos indefinidos, limites não
   declarados).
3. Faça as perguntas **uma de cada vez**, em ordem de prioridade (bloqueantes/alto impacto
   primeiro). Para cada pergunta, prefira um pequeno conjunto de múltipla escolha em vez de uma
   pergunta aberta quando o espaço de respostas razoáveis for enumerável — é mais rápido para o
   usuário responder e mais fácil de registrar.
4. Após cada resposta, incorpore-a imediatamente de volta em `spec.md` no lugar do marcador que ela
   resolveu (não acumule edições para o final) e adicione uma entrada datada em uma seção
   `## Esclarecimentos`.
5. Pare quando não houver mais marcadores restantes nem ambiguidade que o faria hesitar em
   construir sobre ela.

## Saída
Atualize `specs/<NNN-feature-slug>/spec.md` no próprio arquivo:

```markdown
## Esclarecimentos

### AAAA-MM-DD
- P: <pergunta> → R: <resposta>
```

Remova cada marcador `[NEEDS CLARIFICATION: ...]` resolvido do corpo do texto e substitua-o pelo
comportamento definido, referenciando a entrada de esclarecimento quando útil.

## Salvaguarda
Nunca invente uma resposta para um marcador `[NEEDS CLARIFICATION]` em nome do usuário. Se o
usuário não estiver disponível, deixe o marcador no lugar em vez de adivinhar — um palpite errado
se propaga por `plan` e `tasks`.
