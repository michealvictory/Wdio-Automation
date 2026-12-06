describe ('Nextsy web application, E2E', () => {
    it ('verify Nextsy homepage', async () => {
        await browser.url('https://staging.nextsy.co/');
        await expect(browser).toHaveTitle('Nextsy - Discover products through content. Reach new customers.');
    });
    it.skip ('verify Nextsy account creating', async () => {
        const getStartedBtns = await $$('//button[text()="Get started"]');
        await getStartedBtns[0].click();
        await browser.pause(3000);
        const signupBtn = await $('//button[text()="Sign Up"]');
        await signupBtn.click();
        const SignupBtn = await $("//button[text()='Sign Up with Email']");
        await SignupBtn.click();
        const email = await $('//input[@placeholder="Email"]');
        await email.setValue('wave-happy@nvz7qg3a.mailosaur.net');
        const password = await $$('//input[@autocomplete="new-password"]')
        await password[0].setValue('Test123@!')
        await password[1].setValue('Test123@!')
        const icon = await $('//span[@aria-labelledby="register-terms-label"]');
        await icon.click();
        const continueBtn = await $('//button[text()="Sign Up"]');
        await continueBtn.click();
    });
        
    it ('verify login works', async () => {
            const getStartedBtns = await $$('//button[text()="Get started"]');
            await getStartedBtns[0].click();
            const email = await $('//input[@placeholder="Email/Username"]');
            await email.setValue('wave-happy@nvz7qg3a.mailosaur.net');
            const password = await $('//input[@placeholder="Password"]');
            await password.setValue('Test123@!')
            const loginBtn = await $('//button[text()="Log In"]');
            await loginBtn.click();
            // const continueBtn = await $('//button[text()="Continue"]');
            // await continueBtn.click();
            // await browser.pause(6000);
            
        });
    
});