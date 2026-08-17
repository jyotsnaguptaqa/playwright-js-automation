// Locators verified during discovery: see config/application-discovery.md (Search Employees Page)
export class SearchEmployeePage {
    constructor(page) {
        this.page = page;
        this.lastNameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtLastName');
        this.firstNameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtFirstName');
        this.statusSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlStatus');
        this.ginInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtGinNumber');
        this.dateOfBirthInput = page.locator('#ctl00_MedtrackContentPlaceHolder_calDateOfBirth_txtDate');
        this.companySelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlCompany');
        this.categorySelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlCategory');
        this.fitnessStatusSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlFitnessStatus');
        this.advancedSearchLink = page.getByRole('link', { name: 'Advanced Search' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        this.searchResultText = page.getByText('Search Result');
        this.lastNameResultHeader = page.getByRole('link', { name: 'Last Name' });
    }

    async openAdvancedSearch() {
        await this.advancedSearchLink.click();
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async selectStatus(status) {
        await this.statusSelect.selectOption({ label: status });
    }

    async enterGinNumber(gin) {
        await this.ginInput.fill(gin);
    }

    async enterDateOfBirth(dateOfBirth) {
        await this.dateOfBirthInput.fill(dateOfBirth);
    }

    async selectCompany(company) {
        await this.companySelect.selectOption({ label: company });
    }

    async selectCategory(category) {
        await this.categorySelect.selectOption({ label: category });
    }

    async selectFitnessStatus(fitnessStatus) {
        await this.fitnessStatusSelect.selectOption({ label: fitnessStatus });
    }

    async search() {
        await this.searchButton.click();
    }

    async reset() {
        await this.resetButton.click();
    }
}
