(function () {
  const state = {
    projectPath: null,
    adapters: [],
    selectedAssistants: new Set(),
    templates: [],
    activeTemplateId: null,
    dirty: false,
    lang: window.SDD_I18N.defaultLanguage,
  };

  const el = {
    projectPath: document.getElementById('projectPath'),
    chooseFolderBtn: document.getElementById('chooseFolderBtn'),
    recentProjects: document.getElementById('recentProjects'),
    recentProjectsPlaceholder: document.querySelector('#recentProjects option[value=""]'),
    assistantsList: document.getElementById('assistantsList'),
    generateBtn: document.getElementById('generateBtn'),
    generateResult: document.getElementById('generateResult'),
    phaseList: document.getElementById('phaseList'),
    templateTabs: document.getElementById('templateTabs'),
    templateEditor: document.getElementById('templateEditor'),
    editorTitle: document.getElementById('editorTitle'),
    editorBadge: document.getElementById('editorBadge'),
    resetTemplateBtn: document.getElementById('resetTemplateBtn'),
    saveTemplateBtn: document.getElementById('saveTemplateBtn'),
    tabs: document.querySelectorAll('.tab'),
    views: document.querySelectorAll('.view'),
  };

  function t(key) {
    const dict = window.SDD_I18N.strings[state.lang] || window.SDD_I18N.strings.en;
    return dict[key] || window.SDD_I18N.strings.en[key] || key;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    if (!state.projectPath) el.projectPath.textContent = t('noProjectSelected');
  }

  // Language is chosen from the native app menu (main process owns persistence). Template
  // content/title/summary are re-fetched from the backend because they're localized there too —
  // not just relabeled client-side.
  async function applyLanguage(lang) {
    state.lang = lang;
    applyStaticTranslations();
    await refreshTemplates();
    await refreshWorkflow();
  }

  function updateProjectLabel() {
    if (state.projectPath) {
      el.projectPath.textContent = state.projectPath;
      el.projectPath.classList.add('set');
    } else {
      el.projectPath.textContent = t('noProjectSelected');
      el.projectPath.classList.remove('set');
    }
    updateGenerateButton();
  }

  function updateGenerateButton() {
    el.generateBtn.disabled = !state.projectPath || state.selectedAssistants.size === 0;
    el.saveTemplateBtn.disabled = !state.projectPath;
    el.resetTemplateBtn.disabled = !state.projectPath;
  }

  function renderAssistants() {
    el.assistantsList.innerHTML = '';
    state.adapters.forEach((adapter) => {
      const row = document.createElement('div');
      row.className = 'assistant-row';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = `assistant-${adapter.id}`;
      checkbox.checked = state.selectedAssistants.has(adapter.id);
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) state.selectedAssistants.add(adapter.id);
        else state.selectedAssistants.delete(adapter.id);
        window.sdd.setLastAssistants([...state.selectedAssistants]);
        updateGenerateButton();
      });

      const label = document.createElement('label');
      label.htmlFor = checkbox.id;
      label.textContent = adapter.label;

      row.appendChild(checkbox);
      row.appendChild(label);
      el.assistantsList.appendChild(row);
    });
  }

  async function refreshRecentProjects() {
    const recents = await window.sdd.getRecentProjects();
    el.recentProjects.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = t('recentProjectsPlaceholder');
    placeholder.dataset.i18n = 'recentProjectsPlaceholder';
    el.recentProjects.appendChild(placeholder);
    recents.forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p;
      opt.textContent = p;
      el.recentProjects.appendChild(opt);
    });
  }

  async function setProject(projectPath) {
    state.projectPath = projectPath;
    updateProjectLabel();
    await Promise.all([refreshTemplates(), refreshWorkflow()]);
  }

  async function refreshTemplates() {
    state.templates = await window.sdd.listTemplates(state.projectPath);
    if (!state.activeTemplateId && state.templates.length) {
      state.activeTemplateId = state.templates[0].id;
    }
    renderTemplateTabs();
    renderActiveTemplate();
  }

  function renderTemplateTabs() {
    el.templateTabs.innerHTML = '';
    state.templates.forEach((tpl) => {
      const li = document.createElement('li');
      li.textContent = `${tpl.order}. ${tpl.title}`;
      li.className = tpl.id === state.activeTemplateId ? 'active' : '';
      if (tpl.isOverridden) {
        const dot = document.createElement('span');
        dot.className = 'dot';
        dot.title = t('dotTitleCustomized');
        li.appendChild(dot);
      }
      li.addEventListener('click', () => {
        if (state.dirty && !confirm(t('confirmDiscard'))) return;
        state.activeTemplateId = tpl.id;
        state.dirty = false;
        renderTemplateTabs();
        renderActiveTemplate();
      });
      el.templateTabs.appendChild(li);
    });
  }

  function renderActiveTemplate() {
    const tpl = state.templates.find((t) => t.id === state.activeTemplateId);
    if (!tpl) return;
    el.editorTitle.textContent = `${tpl.title} — ${tpl.summary}`;
    el.editorBadge.textContent = tpl.isOverridden ? t('badgeCustomized') : t('badgeDefault');
    el.editorBadge.className = tpl.isOverridden ? 'badge overridden' : 'badge';
    el.templateEditor.value = tpl.body;
    state.dirty = false;
  }

  async function refreshWorkflow() {
    const status = state.projectPath ? await window.sdd.getWorkflowStatus(state.projectPath) : null;
    renderPhaseList(status);
  }

  function renderPhaseList(status) {
    el.phaseList.innerHTML = '';
    const byId = new Map((status || []).map((s) => [s.phaseId, s]));
    const source = state.templates.length
      ? state.templates
      : (status || []).map((s) => ({ id: s.phaseId, order: s.order }));

    source
      .slice()
      .sort((a, b) => a.order - b.order)
      .forEach((phase) => {
        const li = document.createElement('li');
        li.className = 'phase-item';

        const order = document.createElement('div');
        order.className = 'phase-order';
        order.textContent = phase.order;

        const main = document.createElement('div');
        main.className = 'phase-main';
        const title = document.createElement('div');
        title.className = 'phase-title';
        title.textContent = `${phase.title || phase.id} — /speckit.${phase.id}`;
        const summary = document.createElement('div');
        summary.className = 'phase-summary';
        summary.textContent = phase.summary || '';
        main.appendChild(title);
        main.appendChild(summary);

        const badges = document.createElement('div');
        badges.className = 'status-badges';
        const s = byId.get(phase.id);
        if (s && s.commandsGenerated) {
          badges.appendChild(makeBadge(t('badgeCommandsGenerated'), 'on-generated'));
        }
        if (s && s.artifactDetected) {
          badges.appendChild(makeBadge(t('badgeArtifactDetected'), 'on-artifact'));
        }
        if (!s || (!s.commandsGenerated && !s.artifactDetected)) {
          badges.appendChild(makeBadge(t('badgeNotStarted'), ''));
        }

        li.appendChild(order);
        li.appendChild(main);
        li.appendChild(badges);
        el.phaseList.appendChild(li);
      });
  }

  function makeBadge(text, extraClass) {
    const span = document.createElement('span');
    span.className = `badge ${extraClass}`.trim();
    span.textContent = text;
    return span;
  }

  function renderGenerateResult(results) {
    const lines = [];
    results.forEach((r) => {
      const adapter = state.adapters.find((a) => a.id === r.assistantId);
      lines.push(`${adapter ? adapter.label : r.assistantId}:`);
      r.files.forEach((f) => lines.push(`  ${f.status === 'created' ? '+' : '~'} ${f.path}`));
    });
    el.generateResult.textContent = lines.join('\n');
  }

  function wireEvents() {
    el.chooseFolderBtn.addEventListener('click', async () => {
      const chosen = await window.sdd.selectProjectFolder();
      if (chosen) {
        await setProject(chosen);
        await refreshRecentProjects();
      }
    });

    el.recentProjects.addEventListener('change', async () => {
      if (el.recentProjects.value) await setProject(el.recentProjects.value);
    });

    window.sdd.onLanguageChanged((lang) => {
      applyLanguage(lang);
    });

    el.generateBtn.addEventListener('click', async () => {
      el.generateBtn.disabled = true;
      try {
        const results = await window.sdd.generate(state.projectPath, [...state.selectedAssistants]);
        renderGenerateResult(results);
        await refreshWorkflow();
      } finally {
        updateGenerateButton();
      }
    });

    el.templateEditor.addEventListener('input', () => {
      state.dirty = true;
    });

    el.saveTemplateBtn.addEventListener('click', async () => {
      if (!state.projectPath || !state.activeTemplateId) return;
      await window.sdd.saveTemplate(state.projectPath, state.activeTemplateId, el.templateEditor.value);
      await refreshTemplates();
    });

    el.resetTemplateBtn.addEventListener('click', async () => {
      if (!state.projectPath || !state.activeTemplateId) return;
      if (!confirm(t('confirmReset'))) return;
      await window.sdd.resetTemplate(state.projectPath, state.activeTemplateId);
      await refreshTemplates();
    });

    el.tabs.forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        el.tabs.forEach((b) => b.classList.remove('active'));
        el.views.forEach((v) => v.classList.remove('active'));
        tabBtn.classList.add('active');
        document.getElementById(`${tabBtn.dataset.tab}View`).classList.add('active');
      });
    });

    window.addEventListener('beforeunload', (e) => {
      if (state.dirty) e.preventDefault();
    });
  }

  async function init() {
    state.lang = await window.sdd.getLanguage();
    applyStaticTranslations();

    state.adapters = await window.sdd.listAdapters();
    renderAssistants();

    const lastAssistants = await window.sdd.getLastAssistants();
    (lastAssistants || []).forEach((id) => state.selectedAssistants.add(id));
    renderAssistants();

    await refreshRecentProjects();
    await refreshTemplates();
    await refreshWorkflow();
    updateProjectLabel();
    wireEvents();
  }

  init();
})();
