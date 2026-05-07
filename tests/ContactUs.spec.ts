import { test } from '../fixtures/fixtures';
import { testData } from '../test-assets/testData';

test.describe("Contact form flow", () => {
    test("A user can submit the contact form", async ({ homePage, contactPage }) => {
        await test.step('Navigate to contact page', async () => {
            await homePage.goTo();
            await homePage.assertIsOnHomePage();
            await homePage.navigateToContactUs();
            await contactPage.assertIsOnContactPage();
        })

        await test.step('Fill in the form', async () => {
            await contactPage.fillForm(testData.contact.name, testData.contact.email, testData.contact.subject, testData.contact.message
            );
        })

        await test.step('Submit and assert success', async () => {
            await contactPage.submitForm();
            await contactPage.assertSuccessMessageIsVisible();
        })
    })
})