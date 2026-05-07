import { BasePage } from "./base/BasePage";
import { expect } from "@playwright/test";

export class ProductsPage extends BasePage {

    private get searchInput() { return this.page.locator('#search_product'); }
    private get searchButton() { return this.page.locator('#submit_search'); }
    private get continueShoppingButton() { return this.page.locator('.close-modal'); }
    private get searchedProductNames() { return this.page.locator('.product-information h2'); }

    async goTo() {
        await this.page.goto('/products');
        await this.dismissConsent();
    }

    async searchProduct(productName: string) {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    async addProductToCart(productName: string) {
        await this.page.locator('.single-products').filter({ hasText: productName }).locator('.add-to-cart').first().click();
        await this.continueShoppingButton.click();
    }

    async assertIsOnProductsPage() {
        await expect(this.page.getByRole('heading', { name: 'All Products' })).toBeVisible();
    }

    async assertSearchedProductsHeaderIsVisible() {
        await expect(this.page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    }

    async assertSearchResultsAreCorrect(productName: string) {
        const allProductNames = await this.searchedProductNames.allTextContents();

        for (const name of allProductNames) {
            expect(name.toLowerCase()).toContain(productName.toLowerCase());
        }
    }
}
