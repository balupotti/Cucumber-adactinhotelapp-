export class Loginpage{
    constructor(page){
        this.page=page
        this.UserName=page.locator('//input[@id="username"]')
        this.UserPassword=page.locator('//input[@id="password"]')
        this.LoginButton=page.locator('//input[@id="login"]')
    }
    async GotoUrl(){
        await this.page.goto('https://adactinhotelapp.com/')
    }
    async EnterUserName(){
        await this.UserName.fill("BalajiYadav")
    }
    async EnterUserPassword(){
        await this.UserPassword.fill("Balaji@5192")
    }
    async ClickButton(){
        await this.LoginButton.click()
    }
}