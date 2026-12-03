describe ('MyMently web application, E2E', () => {
    it ('verify MyMently homepage', async () => {
        await browser.url('https://www.mymently.com/');
        await expect(browser).toHaveTitle('Mently | Talent Development Infrastructure for Mentorship Programs');
        await browser.pause(3000);
        const cokkie = await $('//button[text()="Accept"]');
        await cokkie.click();
        await browser.pause(3000);
        const navigateBtn = await $('//button[@class="xl:hidden"]');
        await navigateBtn.click();
        await browser.pause(3000);
        const loginBtn = await $('//div[@class="space-y-3 border-t border-gray-100 p-6"]');
        await loginBtn.click();
        //await browser.pause(3000);
        const signupBtn = await $('//a[text()="Sign Up"]');
        await signupBtn.click();
        //await browser.pause(3000);
        const continueEmailBtn = await $('//div[text()="Continue with Email"]');
        await continueEmailBtn.click();
        //await browser.pause(3000);
        const email = await $('//input[@placeholder="Enter your email"]');
        await email.setValue('mymentlytest@gmail.com')
        //await browser.pause(3000);
        const password = await $('//input[@placeholder="Enter your password"]');
        await password.setValue('Tonyvicky1999@');
        //await browser.pause(3000);
        const continueBtn = await $('//button[@type="submit"]');
        await continueBtn.click();
        await browser.pause(3000);
    }); 
});
