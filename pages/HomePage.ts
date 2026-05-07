import { expect } from '@playwright/test';
import { BasePage } from './base/BasePage';

export class HomePage extends BasePage {
    async goTo() {
        await this.setup();
        await this.page.goto('');
        await this.dismissConsent();
    }

    async assertIsOnHomePage() {
        await expect(this.page.getByRole('heading', { name: 'Features Items' })).toBeVisible();
    }

    async navigateToProducts() {
        await this.page.getByRole('link', { name: 'Products' }).click();
        await this.page.waitForURL('**/products', { waitUntil: 'domcontentloaded' });
    }

    async navigateToContactUs() {
        await this.page.getByRole('link', { name: 'Contact us' }).click();
        await this.page.waitForURL('**/contact_us', { waitUntil: 'domcontentloaded' });
    }
}