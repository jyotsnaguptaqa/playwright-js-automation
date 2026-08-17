import { expect } from '@playwright/test';

export class SearchReviewedExamPage {
    constructor(page) {
        this.page = page;

        // User Role
        this.userRoleSelect = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_ddlUserRole'
        );

        // User ID
        this.userIdSelect = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_ddlUserID'
        );

        // From Date
        this.fromDateInput = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_calFromDate_txtDate'
        );

        // To Date
        this.toDateInput = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_calToDate_txtDate'
        );

        // Search button
        this.searchButton = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_btnSearch'
        );

        // Export button
        this.exportButton = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_btnExport'
        );

        // Messages
        this.errorMessage = page.locator('div.ErrorBg');
        this.infoMessage = page.locator('div.InformationBg');
    }

    async waitForPage() {
        await expect(this.searchButton).toBeAttached({
            timeout: 30000
        });

        await expect(this.searchButton).toBeVisible({
            timeout: 10000
        });
    }

    async selectUserRole(role) {
        await this.userRoleSelect.selectOption({
            label: role
        });

        // Wait until the User ID dropdown has options.
        await expect(
            this.userIdSelect.locator('option')
        ).not.toHaveCount(0, {
            timeout: 10000
        });
    }

    async selectUserId(userId) {
        const optionValue = await this.userIdSelect
            .locator('option')
            .evaluateAll((options, requestedUserId) => {
                const option = options.find(
                    option =>
                        option.textContent.trim() === requestedUserId
                );

                return option ? option.value : null;
            }, userId);

        if (!optionValue) {
            throw new Error(
                `User ID "${userId}" was not found in the User ID dropdown.`
            );
        }

        console.log(
            `Selecting User ID "${userId}" with option value "${optionValue}"`
        );

        await this.userIdSelect.selectOption({
            value: optionValue
        });

        await expect(this.userIdSelect).toHaveValue(optionValue);
    }
    async enterFromDate(date) {
        await this.fromDateInput.fill(date);
    }

    async enterToDate(date) {
        await this.toDateInput.fill(date);
    }

    async search() {
        await Promise.all([
            this.page.waitForNavigation({
                waitUntil: 'domcontentloaded',
                timeout: 30000
            }),
            this.searchButton.click()
        ]);
    }

    async verifySearchResult() {
        await expect(this.page.locator('body')).not.toHaveText('', {
            timeout: 30000
        });

        const bodyText = await this.page.locator('body').innerText();

        console.log('Page text after search:\n', bodyText);

        // Expected successful result from the manual test.
        if (bodyText.includes('Records 1 to 10 of 17')) {
            console.log('Search result found.');
            return;
        }

        // Application error message
        if (await this.errorMessage.isVisible()) {
            const message = await this.errorMessage.innerText();

            throw new Error(
                `Search returned an error message: ${message}`
            );
        }

        // Application information message
        if (await this.infoMessage.isVisible()) {
            const message = await this.infoMessage.innerText();

            throw new Error(
                `Search returned an information message: ${message}`
            );
        }

        throw new Error(
            'Search completed but expected search results were not displayed.'
        );
    }
}