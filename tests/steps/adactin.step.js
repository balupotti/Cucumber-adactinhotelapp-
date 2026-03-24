import { Given,When,Then } from "@cucumber/cucumber";
import { Loginpage } from "../page/loginpage.js";
import { SearchingHotel } from "../page/searchHotel.js";


 Given('navigate to Adactin Application',async function () {
          this.login = new Loginpage(this.page)
          await this.login.GotoUrl()
         });
         
         When('enter user Name validate', async function () {
            await this.login.EnterUserName()
          
         });
          When('enter user password validate',async function () {
           await this.login.EnterUserPassword()
         });
         Then('click the login button',async function () {
           await this.login.ClickButton()
         });

         //Searching of Hotel Page

          When('Select the Hotel Location', async function () {
           await this.SearchingForHotel.HotelinCity()
         });

         When('Select the Hotel Name',async function () {
         await this.SearchingForHotel.HotelName()
         });

         When('Select the Room type',async function () {
           await this.SearchingForHotel.Roomtype()
         });

         When('select the Number of Person {int} Or {int}',async function (value1, value2) {
          await this.SearchingForHotel.Roomcapacity()
         });

         When('Select the Room Check-in Date',async function () {
        await this.SearchingForHotel.joinroomDate()
         });
         When('select the Room check-out Date',async function () {
          await this.SearchingForHotel.endingroomDate()
         });


         When('select the Number of  Adults  Room need to Hotel',async function () {
        await this.SearchingForHotel.countOfAdulteRoom()

         });
 
         When('select the Number of Children',async function () {
          await this.SearchingForHotel.countOfChildrenRoom()
         });

         Then('click the Search button',async function () {
         await this.SearchingForHotel.SubmittheSearchingButton()
         });