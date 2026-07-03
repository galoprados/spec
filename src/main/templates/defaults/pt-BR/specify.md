# Especificar

## Propósito
Capturar O QUE a funcionalidade deve fazer e POR QUE isso importa, da perspectiva do usuário e do
negócio. Nenhuma decisão de tecnologia, framework, arquitetura ou modelo de dados pertence aqui —
isso é trabalho da fase `plan`. Uma especificação deve poder ser revisada por alguém que não é
engenheiro.

## Entrada
{{ARGS}}

## Processo
1. Leia `.specify/memory/constitution.md` se existir; não proponha comportamento que viole um
   princípio declarado.
2. Reformule o pedido de funcionalidade com suas próprias palavras em um parágrafo de definição do
   problema: quem tem o problema, o que essa pessoa faz hoje em vez disso, e o que muda quando isso
   for lançado.
3. Enumere cenários concretos de usuário como critérios de aceitação Dado/Quando/Então. Cada
   cenário deve ser testável de forma independente.
4. Liste explicitamente itens **fora de escopo** — coisas que um leitor poderia supor que estão
   incluídas, mas não estão.
5. Marque toda pergunta em aberto que você não consiga responder a partir da entrada como
   `[NEEDS CLARIFICATION: ...]` diretamente no texto, em vez de adivinhar. A fase `clarify` existe
   especificamente para resolver isso.
6. Atribua um identificador curto de funcionalidade (kebab-case, ex.: `023-exportar-para-csv`)
   usado no caminho de saída.

## Saída
Grave o resultado em `specs/<NNN-feature-slug>/spec.md` usando este esqueleto:

```markdown
# Funcionalidade: <nome>

## Definição do Problema
...

## Cenários
1. Dado ... Quando ... Então ...

## Fora de Escopo
- ...

## Perguntas em Aberto
- [NEEDS CLARIFICATION: ...]
```

## Salvaguarda
Se o número de marcadores `[NEEDS CLARIFICATION]` for significativo, pare e encaminhe para
`clarify` antes que alguém comece o `plan`. Uma especificação cheia de marcadores não resolvidos
não está pronta para planejamento.
