describe ('yangamarket web application, E2E', () => {
    it.skip ('verify yangamarket homepage', async () => {
        await browser.url('https://www.yangamarket.co.uk/');
        await expect(browser).toHaveTitle('YangaMarket — Shop the UK. Pay in Naira.');
    });
    it ('verify yangamarket account creating', async () => {
        await browser.url('https://www.yangamarket.co.uk/');
        await expect(browser).toHaveTitle('YangaMarket — Shop the UK. Pay in Naira.');
        await browser.pause(3000);
        const loginBtn = await $('//a[text()="Log in"]');
        await loginBtn.click();
        await browser.pause(3000);
        const createAccountBtn = await $('//a[text()="Create an account"]');
        await createAccountBtn.click();
        await browser.pause(3000);
        const firstName = await $('#firstName');
        await firstName.setValue('Yanga');
        await browser.pause(3000);
        const lastName = await $('#lastName');
        await lastName.setValue('test');
        await browser.pause(3000);
        const email = await $('#email');
        await email.setValue('yangatest@gmail.com');
        await browser.pause(3000);
        const phone = await $('#phone');
        await phone.setValue('08029117976');
        await browser.pause(3000);
        const password = await $('#password');
        await password.setValue('Tonyvicky1999@');
        await browser.pause(3000);
        const address = await $('#line1');
        await address.setValue('mike mgbaeze street, New Haven, Enugu');
        await browser.pause(3000);
        const town = await $('#city');
        await town.setValue('Nsukka');
        await browser.pause(3000);
        const dropdown = await $('#state');
        await dropdown.selectByVisibleText('Enugu');
        await browser.pause(3000);
        const createAccSubmitBtn = await $('//button[@class="press h-14 w-full rounded-full text-[17px] font-bold disabled:opacity-60"]');
        await createAccSubmitBtn.click();
        await browser.pause(3000);



    })
}) 