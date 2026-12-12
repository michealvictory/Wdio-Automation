describe ('MyMently web application, E2E', () => {
    it ('verify MyMently homepage', async () => {
        await browser.url('https://www.mymently.com/');
        await expect(browser).toHaveTitle('Mently | Talent Development Infrastructure for Mentorship Programs');
        await browser.pause(3000);
        const cokkie = await $('//button[text()="Accept"]');
        await cokkie.click();
        //await browser.pause(3000);
        const navigateBtn = await $('//button[@class="xl:hidden"]');
        await navigateBtn.click();
        await browser.pause(3000);
        const loginBtn = await $('//div[@class="space-y-3 border-t border-gray-100 p-6"]');
        await loginBtn.click();
        //await browser.pause(3000);
        //const signupBtn = await $('//a[text()="Sign Up"]');
        //await signupBtn.click();
        //await browser.pause(3000);
        //const continueEmailBtn = await $('//div[text()="Continue with Email"]');
        //await continueEmailBtn.click();
        //await browser.pause(3000);
        //const email = await $('//input[@placeholder="Enter your email"]');
        //await email.setValue('luck-couple@nvz7qg3a.mailosaur.net')
        //await browser.pause(3000);
        //const password = await $('//input[@placeholder="Enter your password"]');
        //await password.setValue('Tonyvicky1999@');
        //await browser.pause(3000);
        //const continueBtn = await $('//button[@type="submit"]');
        //await continueBtn.click();
        //await browser.pause(15000);
        //const otp = await $('//input[@inputmode="numeric"]');
        //await otp.click();
        //await otp.setValue('909759');
        //const verifyBtn = await $('//button[@type="submit"]');
        //await verifyBtn.click();
        //await browser.pause(2000);
        const email = await $('//input[@placeholder="Enter your email"]');
        await email.setValue('ugwuokovictory@gmail.com');
        //await browser.pause(3000);
        const password = await $('//input[@placeholder="Enter your password"]');
        await password.setValue('Tonyvicky1999@');
        const getstaretdBtn = await $('//button[text()="Get Started"]');
        await getstaretdBtn.click();
        //await browser.pause(3000);
        //const icon = await $('//h3[text()="I want to Learn"]');
        //await icon.click();
        //await browser.pause(3000);
        //const continueBtn = await $('//button[text()="Continue"]');
        //await continueBtn.click();
        //await browser.pause(3000);
        //const firstName = await $('//input[@name="firstname"]')
        //await firstName.setValue('Sammy');
        //await browser.pause(3000);
        //const lastName = await $('//input[@name="lastname"]')
        //await lastName.setValue('Duncan');
        //await browser.pause(3000);
        //const selectTopic = await $('//div[text()="Design"]');
        //await selectTopic.click();
        //const SubmitBtn = await $('//button[@type="submit"]');
        //await SubmitBtn.scrollIntoView();
        //await SubmitBtn.waitForClickable();
        //await SubmitBtn.click();
        await browser.pause(5000);
        // const closemodal = await $('//span[text()="Close"]');
        const closemodal = await $('//p[text()="Cancel"]');
        await closemodal.waitForClickable({timeout: 10000});
        await closemodal.click();
        //await $('.modal-close').click();
        const selectCountry = await $('//div[@class="flex items-center gap-2 truncate"]');
        await selectCountry.selectByVisibleText('Nigeria');
        await browser.pause(3000);
        
    

    }); 
});
