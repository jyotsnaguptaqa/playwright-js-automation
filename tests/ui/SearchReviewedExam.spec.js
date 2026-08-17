import { test } from '@playwright/test';

import { NavigationMenu } from '../../pages/NavigationMenu.js';
import { SearchReviewedExamPage } from '../../pages/SearchReviewedExamPage.js';

test.describe('Search Reviewed Exams', () => {

    test('should search reviewed exams with filters', async ({ page }) => {

        const navigationMenu = new NavigationMenu(page);
        const searchReviewedExamPage = new SearchReviewedExamPage(page);

        // Open application
        await page.goto('/', {
            waitUntil: 'domcontentloaded'
        });

        // Navigate to Search Reviewed Exams
        await navigationMenu.openSearchReviewedExams();

        // Wait for page
        await searchReviewedExamPage.waitForPage();

        // Select User Role
        await searchReviewedExamPage.selectUserRole(
            'ISOS Reviewer'
        );

        // Select the exact User ID used in the successful manual search
        await searchReviewedExamPage.selectUserId(
            'isosreviewer'
        );

        // Enter date range
        await searchReviewedExamPage.enterFromDate(
            '01-Jan-2015'
        );

        await searchReviewedExamPage.enterToDate(
            '14-Aug-2026'
        );

        // Search
        await searchReviewedExamPage.search();

        // Verify results
        await searchReviewedExamPage.verifySearchResult();
    });

});