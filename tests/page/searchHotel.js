export class SearchingHotel{
    constructor(page){
        this.page=this.page
        this.locationOfhotel=page.locator('//select[@id="location"]')
        this.SelectHotel=page.locator('//select[@id="hotels"]')
        this.TypeOfroom=page.locator('//select[@id="room_type"]')
        this.NumberofRoom=page.locator('//select[@id="room_nos"]')
        this.checkinRoom=page.locator('//input[@id="datepick_in"]')
        this.checkOutRoom=page.locator('//input[@id="datepick_out"]')
        this.AdultRoom=page.locator('//select[@id="adult_room"]')
        this.ChildrenRoom=page.locator('//select[@id="child_room"]')
        this.ClicksearchingButton=page.locator('//input[@id="Submit"]')
    }

    async HotelinCity(){
        await this.locationOfhotel.selectOption({label:"Sydney"})
    }
   async HotelName(){
     await this.SelectHotel.selectOption({label:"Hotel Sunshine"})
   }
    async Roomtype(){
        await this.TypeOfroom.selectOption({label:"Super Deluxe"})
    }
    async Roomcapacity(){
        await this.NumberofRoom.selectOption({label:"1 - One"})
    }
    async joinroomDate(){
        await this.checkinRoom.fill("25-03-2026")
    }
    async endingroomDate(){
        await this.checkOutRoom.fill("05-04-2026")
    }
    async countOfAdulteRoom(){
        await this.AdultRoom.selectOption({label:"1 - One"})
    }
    async countOfChildrenRoom(){
        await this.ChildrenRoom.selectOption({label:"1 - One"})
    }
    async SubmittheSearchingButton(){
        await this.ClicksearchingButton.click()
    }
   
}