import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { config } from '../config/env.js';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/');

    await loginPage.login(
        config.username,
        config.password
    );

    await page.waitForLoadState('networkidle');

    await page.context().storageState({ path: authFile });
});