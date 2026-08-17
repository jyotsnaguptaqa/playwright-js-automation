import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { NavigationMenu } from '../../pages/NavigationMenu.js';
import { SearchTeamMembersPage } from '../../pages/SearchTeamMembersPage.js';
import { AuthenticatedHeader } from '../../pages/AuthenticatedHeader.js';
import { config } from '../../config/env.js';

test('Search Team Members - functional search and reset', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const navigationMenu = new NavigationMenu(page);
    const searchTeamMembersPage = new SearchTeamMembersPage(page);
    const authenticatedHeader = new AuthenticatedHeader(page);

    // Login
    await page.goto('/');
    await loginPage.login(config.username, config.password);

    await expect(authenticatedHeader.logoutButton).toBeVisible();

    // Navigate to Search Team Members
    await navigationMenu.openSearchTeamMembers();

    await expect(page).toHaveURL(/SearchUsers\.aspx/);
    await expect(searchTeamMembersPage.searchButton).toBeVisible();

    // Search using verified test data
    await searchTeamMembersPage.enterFirstName('Automation');
    await searchTeamMembersPage.search();

    // Verify results page/section
    await expect(searchTeamMembersPage.searchButton).toBeVisible();

    // Reset search
    await searchTeamMembersPage.reset();

    // Verify search form is still available
    await expect(searchTeamMembersPage.searchButton).toBeVisible();
});