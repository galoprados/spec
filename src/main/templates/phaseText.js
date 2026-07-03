// Localized title/summary per phase. This feeds BOTH the renderer's display (via listTemplates)
// and the "description" field written into generated command files (frontmatter/TOML) — so a
// generated command's description matches the language its instructional body was written in.
// The mechanical parts of a command (frontmatter keys, argument placeholders, file paths/
// extensions, the /speckit.<phase> name itself) live in the adapters and are never localized.
module.exports = {
  en: {
    constitution: { title: 'Constitution', summary: 'Define the non-negotiable principles that govern every later phase.' },
    specify: { title: 'Specify', summary: 'Capture WHAT the feature must do and WHY, free of implementation detail.' },
    clarify: { title: 'Clarify', summary: 'Resolve ambiguities in the spec through structured Q&A before planning.' },
    checklist: { title: 'Checklist', summary: 'Produce a quality checklist that pressure-tests the spec for gaps.' },
    plan: { title: 'Plan', summary: 'Decide the technical HOW: architecture, stack, data model, contracts.' },
    tasks: { title: 'Tasks', summary: 'Break the plan into small, ordered, dependency-aware executable tasks.' },
    analyze: { title: 'Analyze', summary: 'Cross-check spec, plan and tasks for consistency before implementation.' },
    implement: { title: 'Implement', summary: 'Execute the tasks in order, following the plan and constitution.' },
    converge: { title: 'Converge', summary: 'Check the implementation against spec/plan/tasks and add any missing work back to tasks.md.' },
  },
  'pt-BR': {
    constitution: { title: 'Constituição', summary: 'Defina os princípios inegociáveis que regem todas as fases seguintes.' },
    specify: { title: 'Especificar', summary: 'Capture O QUÊ a funcionalidade deve fazer e POR QUÊ, sem detalhes de implementação.' },
    clarify: { title: 'Esclarecer', summary: 'Resolva ambiguidades na especificação com perguntas e respostas estruturadas antes de planejar.' },
    checklist: { title: 'Checklist', summary: 'Produza um checklist de qualidade que testa a especificação em busca de lacunas.' },
    plan: { title: 'Planejar', summary: 'Decida o COMO técnico: arquitetura, stack, modelo de dados, contratos.' },
    tasks: { title: 'Tarefas', summary: 'Divida o plano em tarefas executáveis pequenas, ordenadas e com dependências claras.' },
    analyze: { title: 'Analisar', summary: 'Verifique a consistência entre especificação, plano e tarefas antes de implementar.' },
    implement: { title: 'Implementar', summary: 'Execute as tarefas em ordem, seguindo o plano e a constituição.' },
    converge: { title: 'Convergir', summary: 'Verifique a implementação contra spec/plan/tasks e devolva o que faltar para tasks.md.' },
  },
};
