# Playwright Excercise

## Getting started

This is a testing fraework built with Playwright and Typescript using Page Object Method (POM)

### Pre-Requisitees
 - Nodejs
 - Playwright

### Installation Steps

1. **Install Node.js**
    - Download and install from the official website from your OS which can be found here: https://nodejs.org/en

2. **Install dependencies**
    - npm install
    - npx playwright install
    - npm install dotenv

3. **Environment Setup**
    - Add your baseURL to .env

### Running Tests

    - `npx playwright test` (Will run all tests)
    - `npx playwright test xxx.spec.ts (Replace xxx with your chosen spec file that you'd like to specifically run in isolation)
    - `npx playwright test -g "Product flow"` (Will run all tests that belongs to that test scenario, can be found in each spec file with test.describe)
    - `npx playwright test -g "A user is able to search for a product"` (Will run that specific test)
    - `npx playwright show-report (Will host and show a playwright report for your last test run)

## Q & A

1. **Any decisions or trade-offs you made**
    - The first natural decision that I had to make is if it was worth writing this in a BDD format with cucumber and gherkin, however in this case as it's a simple test framework it would seem like overkill, sometimes simplicity is better than overkill, especially as it won't provide any benefits here.
    - The second decision would be how to split up the tests, I made the decision to do one spec for the product purchasing flow and one spec for the contact us form flow, it seems the cleanest seperation and seemed appropriate without making it too granular.
    - Whether it was worth adding a test data file for the strings I had written into the spec files, but just for a cleaner look I chose to go ahead with it, as it also doesn't take all that long to do.
    - Given the time frame, couldn't add better report software (or at least aesthetically appealing) such as Allure or Monocart, so had to stick with the native playwright runner.
    - No tagging, tried to stay within the time frame and it seemed super low priority compared to getting everything running, especially as it's only 3 tests soo seemed wholly unnecessary.

2. **Did you use AI to aid with any of this exercise? If so, where and why?**
    - Honestly yes, there was a point that I was 100% sure I was using the correct locators however I couldn't figure out why Playwright couldn't find the locators. Rather than spending a lot of time going deep into the error message and figuring out what's wrong, I asked Claude (the AI agent I have) to summarise the error and let me know where to look. With that help I was able to quickly implement a method in the BasePage to get around the cookie consent overlay and ad issues that isn't clearly visible when you navigate to the site. What I could have spent 20 minutes figuring out took me 2 minutes to resolve, so seemed like the best case to use it.
    - Had it do some grunt work with setting up the testData.ts rather than doing it myself, fairly simple and tedious to do but AI can do it slightly quicker than I can.
    - Also used Claude to push up to github

3. **Anything you'd improve or add given more time**
    - Possibly using some of playwrights API features to set up states for the tests, rather than progressing a whole flow. However saying that, the tests I wrote are pretty simple for end to end flows, so probably not necessary.
    - Even more assertions to confirm all is working as expected, and more robust item selections as what I currently implemented is only good for pages that aren't paginated and may suffer from further scrutinity. I tried to choose a product that only exists once in the products list but it's not incredibly clever. 
    - Better report software such as Allure or Monocart, but given the timeframe I feel like that was quite low priority compared to actually implementing everything else.
    - Tagging! No tagging at all such as @product or something similar, tried to stick with the timeframe so left that out for this iteration.