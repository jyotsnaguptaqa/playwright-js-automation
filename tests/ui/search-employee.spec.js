import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { NavigationMenu } from '../../pages/NavigationMenu.js';
import { SearchEmployeePage } from '../../pages/SearchEmployeePage.js';
import { AuthenticatedHeader } from '../../pages/AuthenticatedHeader.js';
import { config } from '../../config/env.js';

test('Search Employees - functional search and reset', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const navigationMenu = new NavigationMenu(page);
    const searchEmployeePage = new SearchEmployeePage(page);
    const authenticatedHeader = new AuthenticatedHeader(page);

    // Login
    await page.goto('/');
    await loginPage.login(config.username, config.password);

    await expect(authenticatedHeader.logoutButton).toBeVisible();

    // Navigate to Search Employees
    await navigationMenu.openSearchEmployees();

    await expect(page).toHaveURL(/SearchEmployee\.aspx/);
    await expect(searchEmployeePage.searchButton).toBeVisible();

    // Search using verified test data
    await searchEmployeePage.enterFirstName('Automation');
    await searchEmployeePage.search();

    // Verify search results
    await expect(searchEmployeePage.searchResultText).toBeVisible();
    await expect(searchEmployeePage.lastNameResultHeader).toBeVisible();

    // Reset search
    await searchEmployeePage.reset();

    // Verify search form is still available
    await expect(searchEmployeePage.searchButton).toBeVisible();
});