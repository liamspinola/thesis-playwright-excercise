// fixtures/fixtures.ts
import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { ContactPage } from '../pages/ContactPage';
export { expect } from '@playwright/test';

type Fixtures = {
    homePage: HomePage;
    productPage: ProductsPage;
    cartPage: CartPage;
    contactPage: ContactPage;
}

export const test = base.extend<Fixtures>({

    homePage: async ({ page }, use) => {
        const homePage = new HomePage(page);

        await use(homePage);
    },

    productPage: async ({ page }, use) => {
        const productPage = new ProductsPage(page);

        await use(productPage);
    },

    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page);

        await use(cartPage);
    },

    contactPage: async ({ page }, use) => {
        const contactPage = new ContactPage(page);

        await use(contactPage);
    }
})