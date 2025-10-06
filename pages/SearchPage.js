class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#search_input'); 
    this.searchButton = page.locator('#search_button'); 
    this.results = page.locator('.quote'); 
    this.noResults = page.locator('.no-results'); 
  }

  async navigate() {
    await this.page.goto('http://quotes.toscrape.com/search.aspx');
  }

  async searchFor(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = SearchPage;