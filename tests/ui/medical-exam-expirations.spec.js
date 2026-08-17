import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage.js';
import { NavigationMenu } from '../../pages/NavigationMenu.js';
import { MedicalExamExpirationsPage } from '../../pages/MedicalExamExpirationsPage.js';
import { AuthenticatedHeader } from '../../pages/AuthenticatedHeader.js';
import { config } from '../../config/env.js';

test('Medical Exam Expirations - functional search and reset', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const navigationMenu = new NavigationMenu(page);
    const medicalExamExpirationsPage = new MedicalExamExpirationsPage(page);
    const authenticatedHeader = new AuthenticatedHeader(page);

    // Login
    await page.goto('/');
    await loginPage.login(config.username, config.password);

    await expect(authenticatedHeader.logoutButton).toBeVisible();

    // Navigate to Medical Exam Expirations
    await navigationMenu.openMedicalExamExpirations();

    await expect(page).toHaveURL(/MedicalExamExpirations\.aspx/);
    await expect(medicalExamExpirationsPage.searchButton).toBeVisible();

    // Search using the default/available filter selections
    await medicalExamExpirationsPage.search();

    // Verify search control remains available after search
    await expect(medicalExamExpirationsPage.searchButton).toBeVisible();

    // Reset search
    await medicalExamExpirationsPage.reset();

    // Verify form is available after reset
    await expect(medicalExamExpirationsPage.searchButton).toBeVisible();
});