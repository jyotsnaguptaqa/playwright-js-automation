// Locators verified during discovery: see config/application-discovery.md (Search Team Members Page)
export class SearchTeamMembersPage {
    constructor(page) {
        this.page = page;
        this.userRoleSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlUserRole');
        this.accountStatusSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlAccountStatus');
        this.lastNameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtLastName');
        this.firstNameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtFirstName');
        this.userNameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtUserName');
        this.employeeGinInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtEmpID');
        this.emailInput = page.locator('#ctl00_MedtrackContentPlaceHolder_txtEmail');
        this.companySelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlCompany');
        this.lockedSelect = page.locator('#ctl00_MedtrackContentPlaceHolder_ddlLocked');
        this.searchButton = page.locator('#ctl00_MedtrackContentPlaceHolder_btnSearch');
        this.resetButton = page.locator('#ctl00_MedtrackContentPlaceHolder_btnReset');
    }

    async selectUserRole(role) {
        await this.userRoleSelect.selectOption({ label: role });
    }

    async selectAccountStatus(status) {
        await this.accountStatusSelect.selectOption({ label: status });
    }

    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }

    async enterUserName(userName) {
        await this.userNameInput.fill(userName);
    }

    async enterEmployeeGin(gin) {
        await this.employeeGinInput.fill(gin);
    }

    async enterEmail(email) {
        await this.emailInput.fill(email);
    }

    async selectCompany(company) {
        await this.companySelect.selectOption({ label: company });
    }

    async selectLocked(locked) {
        await this.lockedSelect.selectOption({ label: locked });
    }

    async search() {
        await this.searchButton.click();
    }

    async reset() {
        await this.resetButton.click();
    }
}
