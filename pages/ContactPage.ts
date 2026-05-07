import { BasePage } from "./base/BasePage";
import { expect } from "@playwright/test";

export class ContactPage extends BasePage {

    private get nameInput() { return this.page.getByTestId('name'); }
    private get emailInput() { return this.page.getByTestId('email'); }
    private get subjectInput() { return this.page.getByTestId('subject'); }
    private get messageInput() { return this.page.getByTestId('message'); }
    private get submitButton() { return this.page.getByTestId('submit-button'); }
    private get successMessage() { return this.page.locator('#contact-page .alert-success'); }

    async goTo() {
        await this.page.goto('/contact_us');
        await this.dismissConsent();
    }

    async fillForm(name: string, email: string, subject: string, message: string) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }

    async submitForm() {
        this.page.once('dialog', dialog => dialog.accept());
        await this.submitButton.click();
    }

    async assertIsOnContactPage() {
        await expect(this.page.getByRole('heading', { name: 'Contact us' })).toBeVisible();
    }

    async assertSuccessMessageIsVisible() {
        await expect(this.successMessage).toContainText('Success! Your details have been submitted successfully.');
    }
}
