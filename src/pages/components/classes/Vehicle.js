export default class Vehicle {
    //Declare all variables for vehicle class
    id
    make
    model
    year
    licensePlate
    rentPerDay
    to

    //Constructor for vehicle class
    constructor(id, make, model, year, licensePlate, rentPerDay) {
        this.id = id
        this.make = make
        this.model = model
        this.year = year
        this.licensePlate = licensePlate
        this.rentPerDay = rentPerDay
        this.to = null
    }
}
