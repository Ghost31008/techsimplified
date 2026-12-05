'use strict';

(function () {
  const STORAGE_KEY = 'techsimplified.settings.v1';
  const defaults = {
    budget: 1200,
    use: 'light',
    brand: 'all',
    category: 'all',
    search: '',
    guard: true,
    compare: [],
    priorities: ['speed'],
    saved: [],
    showSaved: false
  };

  function cleanState(value) {
    const saved = value && typeof value === 'object' ? value : {};
    const budget = Number(saved.budget);
    const categories = ['all', 'pc', 'laptop', 'monitor', 'mouse', 'headset'];
    const priorityOptions = ['battery', 'speed', 'comfort'];
    return {
      ...defaults,
      ...saved,
      budget: Number.isFinite(budget) ? Math.max(300, Math.min(7000, budget)) : defaults.budget,
      category: categories.includes(saved.category) ? saved.category : defaults.category,
      compare: Array.isArray(saved.compare) ? saved.compare.filter(item => typeof item === 'string').slice(0, 3) : [],
      priorities: Array.isArray(saved.priorities) ? saved.priorities.filter(item => priorityOptions.includes(item)) : defaults.priorities,
      saved: Array.isArray(saved.saved) ? saved.saved.filter(item => typeof item === 'string') : [],
      showSaved: Boolean(saved.showSaved)
    };
  }

  function loadState() {
    try {
      return cleanState(JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}'));
    } catch {
      return { ...defaults };
    }
  }

  function saveState(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanState(state)));
      return true;
    } catch {
      return false;
    }
  }

  window.techSimplifiedStorage = { loadState, saveState };
})();
