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

    it.skip ('verify search field works', async () => {
        const searchField = await $$('//input[@data-slot="input-group-control"]');
        await searchField[0].setValue('book');
        await expect(searchField[0]).toHaveValue('book');
        await browser.pause(2000);
        const searchBtn = await $('//span[@class="flex-1 truncate"]');
        await searchBtn.click();
        await browser.pause(5000);
        });

    it.skip ('verify marketplace product search field', async () => {
        const marketplaceBtn = await $("//a[@id='base-ui-_R_3qt6lapta_']")
        await marketplaceBtn.click();
        const productSearchField = await $('//input[@placeholder="Search for products"]');
        await productSearchField.setValue('Benz')
        await browser.pause(5000);
        });
    it.skip ('verify product add to cart works', async () => {
        const marketplaceBtn = await $("//a[@id='base-ui-_R_3qt6lapta_']")
        await marketplaceBtn.click();
        const selectProduct = await $('//p[text()="Mercedes Benz"]');
        await selectProduct.click();
        await browser.pause(5000);
        const addtocartBtn = await $$(`//button[@class="group/button inline-flex items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 border-border hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground size-11 shrink-0 rounded-full bg-background"]`);
        //await addtocartBtn[0].waitForClickable({ timeout: 10000 });
        await addtocartBtn[0].click();
        await browser.pause(5000);
        });   
        
    it.skip ('verify message user', async () => {
        const searchField = await $$('//input[@data-slot="input-group-control"]');
        await searchField[0].setValue('Remab374');
        await expect(searchField[0]).toHaveValue('Remab374');
        await browser.pause(2000);
        const searchBtn = await $('//span[@class="flex-1 truncate"]');
        await searchBtn.click();
        const username = await $('//span[text()="Richard Asogwa"]');
        await username.click();
        const message = await $('//a[@aria-label="Message Richard Asogwa"]');
        await message.click();
        const messagefield = await $('//textarea[@enterkeyhint="send"]');
        await expect(messagefield).toHaveText('Hi Richard Asogwa, I came across your profile on Nextsy and wanted to reach out.');
        const sendBtn = $('//button[@type="submit"]');
        (await sendBtn).click();
        await browser.pause(5000);
    });

    it ('verify follow user', async () => {
        const searchField = await $$('//input[@data-slot="input-group-control"]');
        await searchField[0].setValue('Remab374');
        await expect(searchField[0]).toHaveValue('Remab374');
        await browser.pause(2000);
        const searchBtn = await $('//span[@class="flex-1 truncate"]');
        await searchBtn.click();
        const username = await $('//span[text()="Richard Asogwa"]');
        await username.click();
        const followBtn = await $(`//button[@class="group/button inline-flex shrink-0 items-center justify-center border border-transparent bg-clip-padding font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 bg-primary text-primary-foreground hover:bg-primary/80 gap-1.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 rounded-full h-10 px-6 text-sm"]`);
        await followBtn.click();
        await browser.pause(5000);

    });
});