const { test, expect } = require('../fixtures/searchFixtures.js');

test.describe('Quotes Search Tests', () => {

  test('positive: search for "Albert" returns results', async ({ searchPOM, page }) => {
    await searchPOM.navigate();
    await searchPOM.searchFor('Albert');

    await expect(page).toHaveURL(/.*Albert/);
    await expect(searchPOM.results).toBeVisible();
    const count = await searchPOM.results.count();
    expect(count).toBeGreaterThan(0);
  });

  test('negative: search for nonsense query shows "no results"', async ({ searchPOM }) => {
    await searchPOM.navigate();
    const nonsense = `no-such-author-${Date.now()}`;
    await searchPOM.searchFor(nonsense);
    await expect(searchPOM.noResults).toBeVisible();
  });

});

