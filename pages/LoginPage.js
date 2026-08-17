import { expect } from '@playwright/test';

// Locators verified during discovery: see config/application-discovery.md (Login Page)
export class LoginPage {
    constructor(page) {
        this.page = page;

        // Username
        this.usernameInput = page.locator('#ctl00_MedtrackContentPlaceHolder_UserName');

        // Password
        this.passwordInput = page.locator('#ctl00_MedtrackContentPlaceHolder_Password');

        // CAPTCHA question
        this.captchaCode = page.locator(
            '#captchaText'
        );

        // CAPTCHA input
        this.captchaInput = page.getByRole('textbox', {
            name: 'Captcha Input'
        });

        // Login / Submit button
        this.submitButton = page.locator(
            '#ctl00_MedtrackContentPlaceHolder_bLogin'
        );
    }

    async setCodeForVerification() {
        // Wait for CAPTCHA question
        await this.captchaCode.waitFor({
            state: 'visible',
            timeout: 30000
        });

        const captchaText = await this.captchaCode.innerText();

        console.log(
            `CAPTCHA question: "${captchaText}"`
        );

        const parts = captchaText.split('+');

        if (parts.length !== 2) {
            throw new Error(
                `Unexpected CAPTCHA format: "${captchaText}"`
            );
        }

        const firstNumber = parseInt(
            parts[0].trim(),
            10
        );

        const secondNumber = parseInt(
            parts[1].split('=')[0].trim(),
            10
        );

        if (
            Number.isNaN(firstNumber) ||
            Number.isNaN(secondNumber)
        ) {
            throw new Error(
                `Unable to calculate CAPTCHA: "${captchaText}"`
            );
        }

        const sum = firstNumber + secondNumber;

        console.log(
            `CAPTCHA: ${firstNumber} + ${secondNumber} = ${sum}`
        );

        // Enter CAPTCHA answer
        await this.captchaInput.fill(
            String(sum)
        );

        // Move focus away from CAPTCHA.
        // The application appears to enable Submit
        // after the CAPTCHA field loses focus.
        await this.captchaInput.press('Tab');

        // Wait for application JavaScript to enable Submit
        await expect(this.submitButton).toBeEnabled({
            timeout: 10000
        });
    }

    async login(username, password) {
        await this.usernameInput.fill(
            username
        );

        await this.passwordInput.fill(
            password
        );

        // Calculate and enter CAPTCHA
        await this.setCodeForVerification();

        // Submit login
        await this.submitButton.click();
    }
}