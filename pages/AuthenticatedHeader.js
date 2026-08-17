// Authenticated header, verified during discovery: see config/application-discovery.md
// (Application Navigation - Header). Only "Log out" has a verified selector; the other
// links are documented by name only, so their locators use getByRole('link', { name })
// as the evidence-based choice. "My details" and "Change Password" are intentionally
// exposed without action methods - discovery did not explore those flows.
export class AuthenticatedHeader {
    constructor(page) {
        this.page = page;
        this.needHelpLink = page.getByRole('link', { name: 'Need Help?' });
        this.myDetailsLink = page.getByRole('link', { name: 'My details' });
        this.changePasswordLink = page.getByRole('link', { name: 'Change Password' });
        this.logoutButton = page.locator('#ctl00_loginView_btnLogout');
    }

    async isLoggedIn() {
        return this.logoutButton.isVisible();
    }

    async logout() {
        await this.logoutButton.click();
    }
}
