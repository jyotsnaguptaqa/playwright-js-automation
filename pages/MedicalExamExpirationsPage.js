// Locators verified during discovery: see config/application-discovery.md (Medical Exam Expirations Page)
export class MedicalExamExpirationsPage {
    constructor(page) {
        this.page = page;
        this.companySelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlCompany');
        this.expirationPeriodSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlExpirationPeriod');
        this.statusSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlStatus');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        // Export is exposed as a documented locator only - discovery marked export as
        // restricted, so no method clicks it. Do not add an exportResults() action.
        this.exportButton = page.locator('#ctl00_MedtrackContentPlaceHolder_btnExport2');
        this.resetButton = page.locator('#ctl00_MedtrackContentPlaceHolder_btnReset');
        this.cancelButton = page.locator('#ctl00_MedtrackContentPlaceHolder_btnCancel');
    }

    async selectCompany(company) {
        await this.companySelect.selectOption({ label: company });
    }

    async selectExpirationPeriod(period) {
        await this.expirationPeriodSelect.selectOption({ label: period });
    }

    async selectStatus(status) {
        await this.statusSelect.selectOption({ label: status });
    }

    async search() {
        await this.searchButton.click();
    }

    async reset() {
        await this.resetButton.click();
    }

    async cancel() {
        await this.cancelButton.click();
    }
}
