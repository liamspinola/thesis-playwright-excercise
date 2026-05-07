import { Page } from "@playwright/test";

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    private get consentButton() {
        return this.page.locator('.fc-button.fc-cta-consent').first();
    }

    private get consentRoot() {
        return this.page.locator('.fc-consent-root');
    }

    async setup() {
        await this.page.route(/(googlesyndication|doubleclick\.net|googleadservices)/, route => route.abort());
        await this.page.addLocatorHandler(
            this.consentRoot,
            async () => {
                try {
                    await this.consentButton.click({ timeout: 2000 });
                } catch {
                    // overlay not dismissible, continue
                }
            }
        );
    }

    async dismissConsent() {
        try {
            if (!await this.consentRoot.isVisible()) return;
            await this.consentButton.click({ timeout: 3000 });
            await this.consentRoot.waitFor({ state: 'hidden', timeout: 3000 });
        } catch {
            // consent couldn't be dismissed, continue
        }
    }
}
