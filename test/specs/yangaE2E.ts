describe ('yangamarket web application, E2E', () => {
    it ('verify yangamarket homepage', async () => {
        await browser.url('https://www.yangamarket.co.uk/');
        await expect(browser).toHaveTitle('YangaMarket — Shop the UK. Pay in Naira.');
    });
}) 