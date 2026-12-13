import SportyBetPage from '../../pages/SportyBet.Page.ts';

describe ('SportyBet web application E2E', () =>{
    it.skip ('verify login works', async () => {
        await SportyBetPage.browserUrl();
        await SportyBetPage.login('08039117976', 'tonyvicky1999');
        await browser.pause(5000);
    })

    it.skip ('Verify user registration works', async () =>{
        await SportyBetPage.browserUrl();
        await SportyBetPage.Register('09160881297', 'Tonyvicky1999');
        await browser.pause(5000);
    })

    it.skip ('verify football page work perfectly', async () =>{
        await SportyBetPage.browserUrl();
        await browser.pause(10000);
        await SportyBetPage.Football();
        await browser.pause(10000);
    } )
})

