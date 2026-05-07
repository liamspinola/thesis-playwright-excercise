import { test, expect } from '../fixtures/fixtures';
import { testData } from '../test-assets/testData';

test.describe("Product flow", () => {
    test.beforeEach(async ({ homePage, productPage }) => {
        await homePage.goTo();
        await homePage.assertIsOnHomePage();
        await homePage.navigateToProducts();
        await productPage.assertIsOnProductsPage();
    })

    test("A user is able to search for a product", async ({ productPage }) => {
        await test.step('Search for Dress', async () => {
            await productPage.searchProduct(testData.search.searchTerm);
            await productPage.assertSearchedProductsHeaderIsVisible();
            await productPage.assertSearchResultsAreCorrect(testData.search.searchTerm);
        })
    })

    test("A user can add two products to the cart and verify the cart contains two items", async ({ productPage, cartPage }) => {
        await test.step('Add two products to cart', async () => {
            await productPage.addProductToCart(testData.cart.productOne);
            await productPage.addProductToCart(testData.cart.productTwo);
        })

        await test.step('Navigate to cart and assert two items', async () => {
            await cartPage.goTo();
            await cartPage.assertCartItemCountIsCorrect(2);
        })
    })
})