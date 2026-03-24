import { Before,After } from "@cucumber/cucumber";
import { Loginpage } from "../page/loginpage.js";
import { SearchingHotel } from "../page/searchHotel.js";


Before(async function () {
    
    await this.openBrowser()
    this.login = new Loginpage(this.page)
    this.SearchingForHotel = new SearchingHotel(this.page)
})
After(async function() {
  await this.CloseBrowser()
})

