// UI chrome translations only (buttons, labels, badges). Phase title/summary text is NOT here —
// it now comes pre-localized from the backend (see src/main/templates/phaseText.js), because that
// same text is also embedded as the "description" of generated command files, and must match
// whatever language the template body itself was generated in.
window.SDD_I18N = {
  defaultLanguage: 'en',
  languages: [
    { code: 'en', label: 'English' },
    { code: 'pt-BR', label: 'Português (BR)' },
  ],

  strings: {
    en: {
      brandSub: 'Spec-Driven Development scaffolding',
      languageLabel: 'Language',
      projectHeader: 'Project',
      noProjectSelected: 'No project selected',
      chooseFolder: 'Choose Folder…',
      recentProjectsPlaceholder: 'Recent projects…',
      assistantsHeader: 'AI Assistants',
      assistantsHint: 'Each phase is emitted in the exact command format that assistant expects.',
      generateBtn: 'Generate Commands',
      tabWorkflow: 'Workflow',
      tabTemplates: 'Templates',
      workflowIntro:
        'The recommended sequence — each phase separates intention, requirement, technical ' +
        'decision, and execution. Status is best-effort: it reflects files this app generated and ' +
        'artifacts it found on disk, not what happens inside your AI assistant.',
      resetTemplateBtn: 'Reset to default',
      saveTemplateBtn: 'Save',
      badgeNotStarted: 'Not started',
      badgeCommandsGenerated: 'Commands generated',
      badgeArtifactDetected: 'Artifact detected',
      badgeCustomized: 'Customized',
      badgeDefault: 'Default',
      dotTitleCustomized: 'Customized for this project',
      confirmDiscard: 'Discard unsaved changes to this template?',
      confirmReset: 'Reset this template to its default? Your customization will be lost.',
    },
    'pt-BR': {
      brandSub: 'Scaffolding de Spec-Driven Development',
      languageLabel: 'Idioma',
      projectHeader: 'Projeto',
      noProjectSelected: 'Nenhum projeto selecionado',
      chooseFolder: 'Escolher Pasta…',
      recentProjectsPlaceholder: 'Projetos recentes…',
      assistantsHeader: 'Assistentes de IA',
      assistantsHint: 'Cada fase é gerada no formato de comando exato que aquele assistente espera.',
      generateBtn: 'Gerar Comandos',
      tabWorkflow: 'Fluxo de Trabalho',
      tabTemplates: 'Modelos',
      workflowIntro:
        'A sequência recomendada — cada fase separa intenção, requisito, decisão técnica e ' +
        'execução. O status é uma estimativa: reflete os arquivos que este app gerou e os ' +
        'artefatos encontrados em disco, não o que acontece dentro do seu assistente de IA.',
      resetTemplateBtn: 'Restaurar padrão',
      saveTemplateBtn: 'Salvar',
      badgeNotStarted: 'Não iniciado',
      badgeCommandsGenerated: 'Comandos gerados',
      badgeArtifactDetected: 'Artefato detectado',
      badgeCustomized: 'Personalizado',
      badgeDefault: 'Padrão',
      dotTitleCustomized: 'Personalizado para este projeto',
      confirmDiscard: 'Descartar alterações não salvas neste modelo?',
      confirmReset: 'Restaurar este modelo para o padrão? Sua personalização será perdida.',
    },
  },
};
