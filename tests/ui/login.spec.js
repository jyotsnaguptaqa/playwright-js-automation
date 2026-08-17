import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage.js';
import { NavigationMenu } from '../../pages/NavigationMenu.js';
import { AuthenticatedHeader } from '../../pages/AuthenticatedHeader.js';
import { SearchEmployeePage } from '../../pages/SearchEmployeePage.js';
import { config } from '../../config/env.js';

test.describe('Login', () => {

    test('user can log in and view the Search Employees page', async ({ page }) => {

        // Arrange
        const loginPage = new LoginPage(page);
        const authenticatedHeader = new AuthenticatedHeader(page);
        const navigationMenu = new NavigationMenu(page);
        const searchEmployeePage = new SearchEmployeePage(page);

        // Act - Open application
        await page.goto('/', {
            waitUntil: 'domcontentloaded'
        });

        // Act - Login
        // CAPTCHA is automatically handled inside LoginPage.login()
        await loginPage.login(
            config.username,
            config.password
        );

        // Assert - Authentication succeeded
        await expect(
            authenticatedHeader.logoutButton
        ).toBeVisible({
            timeout: 30000
        });

        // Act - Navigate to Search Employees
        await navigationMenu.openSearchEmployees();

        // Assert - Search Employees page is displayed
        await expect(page).toHaveURL(
            /SearchEmployee\.aspx/i,
            {
                timeout: 30000
            }
        );

        await expect(
            searchEmployeePage.searchButton
        ).toBeVisible({
            timeout: 30000
        });
    });

});