// Left-hand navigation, verified during discovery:
// see config/application-discovery.md (Application Navigation).

export class NavigationMenu {
    constructor(page) {
        this.page = page;

        this.searchEmployeesLink = page.getByRole('link', {
            name: 'Search Employees'
        });

        this.searchTeamMembersLink = page.getByRole('link', {
            name: 'Search Team Members'
        });

        this.medicalExamExpirationsLink = page.getByRole('link', {
            name: 'Medical Exam Expirations'
        });

        this.searchReviewedExamsLink = page.getByRole('link', {
            name: 'Search Reviewed Exams'
        });
    }

    async openSearchEmployees() {
        await this.searchEmployeesLink.click();
    }

    async openSearchTeamMembers() {
        await this.searchTeamMembersLink.click();
    }

    async openMedicalExamExpirations() {
        await this.medicalExamExpirationsLink.click();
    }

    async openSearchReviewedExams() {
        await this.searchReviewedExamsLink.waitFor({
            state: 'visible',
            timeout: 30000
        });

        await this.searchReviewedExamsLink.click();
    }
}