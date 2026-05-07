import { BasePage } from "./base/BasePage";
import { expect } from "@playwright/test";

export class CartPage extends BasePage {

    private get cartItems() { return this.page.locator('#cart_info_table tbody tr'); }

    async goTo() {
        await this.page.goto('/view_cart');
    }

    async assertCartItemCountIsCorrect(expectedCount: number) {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }
}
