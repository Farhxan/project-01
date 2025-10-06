const base = require('@playwright/test');
const SearchPage = require('../pages/SearchPage');

const test = base.test.extend({
  searchPOM: async ({ page }, use) => {
    const searchPage = new SearchPage(page);
    await use(searchPage);
  },
});

module.exports = { test, expect: base.expect };
