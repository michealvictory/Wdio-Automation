class SportyBetPage{
    get phone() {
        return $$('//input[@placeholder="Mobile Number"]');
    }

    get password() {
        return $('//input[@placeholder="Password"]');
        
    }

    get SetPassword() {
        return $('//input[@placeholder="Set Password"]');
    }

    get loginBtn() {
        return $('//button[@data-cms-key="log_in"]');
    }

    get RegisterBtn() {
        return $('//button[text()="Register"]');
    }

    get CreatAccBtn() {
        return $('//span[text()="Create New Account"]');
    }

    get VoiceotpBtn() {
        return $('//span[text()="Voice OTP"]');
    }

    get Captcha() {
        return $('//div[text()="Solve Question Below"]');
    }

    get FootballBtn() {
        return $('//span[text()="Football"]');
    }


    async browserUrl() {
        await browser.url("https://www.sportybet.com/ng/");
        await expect(browser).toHaveTitle("Online Sports Betting International & Live Betting Odds at SportyBet | SportyBet");
    }

    async login(phone: string, password: string) {
        await this.phone[0].setValue(phone);
        await this.password.setValue(password);
        (await this.loginBtn).click();
    }

    async Register(phone: string, password: string) {
        await this.RegisterBtn.click();
        await this.phone[0].setValue(phone);
        await this.SetPassword.setValue(password);
        await this.CreatAccBtn.click();
        await this.VoiceotpBtn.click();
        await expect(this.Captcha).toHaveText('Solve Question Below');
    }

    async Football() {
        await this.FootballBtn.click();
        
    }
}
export default new SportyBetPage();