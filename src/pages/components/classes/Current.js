import Customer from "./Customer";
import VehicleManager from "./VehicleManager.js";
import Vehicle from "./Vehicle.js";

export default class CurrentCustomer extends Customer { //Inherits properties from the customer class
    //Declare extra variables for current customer class
    car
    period
    vehicleManager

    //Constructor for current customer class
    constructor(name, phoneNumber, email, address, car, period) {
        super(name, phoneNumber, email, address); //Uses constructor of the Customer class
        this.car = car;
        this.period = period;
        this.to = null;
    }

    updateCar(){ //Updates the vehicle manager to make it possible to fetch data of the car being rented
        let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];

        this.vehicleManager = new VehicleManager();
        for (let i = 0; i < vehicles.length; i++) {
        this.vehicleManager.insert(new Vehicle(vehicles[i][0], vehicles[i][1], vehicles[i][2], vehicles[i][3], vehicles[i][4], vehicles[i][5]));
        }
    }

    calculateRent(){
        this.updateCar(); //Updates the vehicle manager to guarantee that the car exists
        return Number(this.vehicleManager.find(this.car).rentPerDay) * Number(this.period); //Returns the calculated rent
    }
}