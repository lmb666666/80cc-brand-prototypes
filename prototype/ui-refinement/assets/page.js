(function () {
  'use strict';

  function activate(button, selector) {
    const parent = button.parentElement;
    if (!parent) return;
    parent.querySelectorAll(selector).forEach((item) => {
      const active = item === button;
      item.classList.toggle('is-active', active);
      if (item.hasAttribute('aria-selected')) item.setAttribute('aria-selected', String(active));
      if (item.hasAttribute('aria-pressed')) item.setAttribute('aria-pressed', String(active));
    });
  }

  document.addEventListener('click', (event) => {
    const tab = event.target.closest('.tabs__trigger, .line-tabs__tab');
    if (tab) {
      activate(tab, tab.classList.contains('tabs__trigger') ? '.tabs__trigger' : '.line-tabs__tab');
      const tabs = tab.closest('[data-panels]');
      const targetId = tab.dataset.tabTarget;
      if (tabs && targetId) {
        tabs.querySelectorAll('[data-tab-panel]').forEach((panel) => {
          panel.hidden = panel.id !== targetId;
        });
      }
      return;
    }

    const chip = event.target.closest('.toggle-chip');
    if (chip) {
      const group = chip.closest('.toggle-group');
      if (!group) return;
      if (group.dataset.multi === 'true') {
        const active = !chip.classList.contains('is-active');
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      } else {
        activate(chip, '.toggle-chip');
      }
      return;
    }

    const toggleSwitch = event.target.closest('.switch');
    if (toggleSwitch) {
      const active = !toggleSwitch.classList.contains('is-on');
      toggleSwitch.classList.toggle('is-on', active);
      toggleSwitch.setAttribute('aria-checked', String(active));
      return;
    }

    const themeButton = event.target.closest('[data-theme-toggle]');
    if (themeButton) {
      document.documentElement.classList.toggle('dark');
      return;
    }

    const check = event.target.closest('.check');
    if (check && !event.target.closest('input')) {
      const input = check.querySelector('input');
      if (input) {
        input.checked = !input.checked;
        check.classList.toggle('is-checked', input.checked);
      }
    }
  });
})();
