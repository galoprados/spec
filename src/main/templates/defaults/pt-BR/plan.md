# Planejar

## Propósito
Decidir o COMO técnico: arquitetura, stack, modelo de dados, limites de módulos e contratos
necessários para atender à especificação — agora que O QUÊ e O PORQUÊ já estão definidos e
esclarecidos. Esta é a primeira fase em que detalhes de implementação são apropriados.

## Entrada
{{ARGS}}

## Processo
1. Carregue `.specify/memory/constitution.md` e `specs/<NNN-feature-slug>/spec.md`. Recuse-se a
   planejar contra uma especificação com marcadores `[NEEDS CLARIFICATION]` em aberto.
2. Avalie o código-base existente em busca de padrões, utilitários e arquitetura já em uso —
   prefira reutilizar e estender a introduzir uma abordagem paralela. Anote o que você encontrou e
   por que está reutilizando ou divergindo deliberadamente disso.
3. Decida, e justifique em uma ou duas frases cada:
   - Arquitetura / limites de componentes para esta funcionalidade.
   - Mudanças no modelo de dados, se houver (novos campos, migrações, implicações de
     armazenamento).
   - Contratos externos (formatos de API, flags de CLI, formatos de arquivo) que esta
     funcionalidade introduz ou altera.
   - Principais trade-offs considerados e por que a opção escolhida venceu, quando mais de uma era
     viável.
4. Sinalize explicitamente qualquer coisa que contradiga um princípio da constituição — não
   escolha silenciosamente a opção mais conveniente.
5. Não escreva passos no nível de tarefa aqui; isso é trabalho de `tasks`. Fique no nível de
   decisões que um revisor precisa aprovar antes que a divisão em tarefas comece.

## Saída
Grave o resultado em `specs/<NNN-feature-slug>/plan.md`:

```markdown
# Plano Técnico: <nome da funcionalidade>

## Arquitetura
...

## Modelo de Dados
...

## Contratos
...

## Alternativas Consideradas
- Opção — por que foi rejeitada
```

## Salvaguarda
Se uma decisão aqui depender de uma pergunta de produto sem resposta, isso é uma lacuna da
especificação, não um detalhe de planejamento a ser contornado — encaminhe de volta para `clarify`
em vez de presumir uma resposta.
