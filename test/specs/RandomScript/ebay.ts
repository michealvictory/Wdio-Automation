describe('ebay application', () => {
    it('verify ebay search blog', async () => {
        await browser.url('https://www.ebay.com/');
        await expect(browser).toHaveTitle('Electronics, Cars, Fashion, Collectibles & More | eBay');
        await browser.pause(5000);
        const search = await $("//input[@name='_nkw']");
        await search.setValue('bag');
        await browser.pause(5000);
        const searchBtn = await $('//button[@type="submit"]');
        await searchBtn.click();
        await browser.pause(5000);
    });
})  