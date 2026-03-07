import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import CurrentCustomer from './components/classes/Current.js'
import Customer from './components/classes/Customer.js'
import CustomerManager from './components/classes/CustomerManager.js'
import Vehicle from './components/classes/Vehicle.js'
import VehicleManager from './components/classes/VehicleManager.js'


function Loadout() {
  let [rent, setRent] = useState(0);

  //Creates a customer manager and fills it with instances of the customers from local storage
  let [customers, setCustomers] = useState(JSON.parse(localStorage.getItem("customers")) || [])
  let customerManager = new CustomerManager()

  for (let i = 0; i < customers.length; i++) {
    customerManager.insert(new Customer(customers[i][0], customers[i][1], customers[i][2], customers[i][3]));
  }

  //Creates a vehicle manager and fills it with instances of the vehicles from local storage
  let [vehicles, setVehicles] = useState(JSON.parse(localStorage.getItem("vehicles")) || [])
  let vehicleManager = new VehicleManager()

  for (let i = 0; i < vehicles.length; i++) {
    vehicleManager.insert(new Vehicle(vehicles[i][0], vehicles[i][1], vehicles[i][2], vehicles[i][3], vehicles[i][4], vehicles[i][5]));
  }

  //Calculates the rent for a customer based on their vehicle and period
  const rentcalc = () => {
    if (!document.getElementById('name').value || !document.getElementById('vehicleID').value || !document.getElementById('period').value) {
        alert("All fields are required") //Checks if all fields are filled
      }
    else if (!vehicleManager.checkInside(document.getElementById('vehicleID').value)){
      alert("Vehicle ID not found"); //Checks if the vehicle ID exists
    }
    else if (!customerManager.checkInside(document.getElementById('name').value)){
      alert("Customer not found"); //Checks if the customer name exists
    }
    else{
      const customer = [
          ...customerManager.find(document.getElementById('name').value),
          document.getElementById('vehicleID').value,
          document.getElementById('period').value
      ]
      if (!Number.isFinite(+customer[-1])){
        alert("Period must be a number"); //Checks if the period is a number
      }
      else{
        const currentCustomer = new CurrentCustomer(...customer); //Creates an instance of current customer to calculate
        setRent(currentCustomer.calculateRent()); //Updates the state of the rent so React updates the page
      }
    }
  }

  return (

    <>
      <Navbar />
        <div className="p-8 col-span-2 content-center h-fit w-full">
        <div className="p-8 mb-4 content-center bg-base-200 h-fit ">
          <h1 className="text-md font-bold">Customers: {(JSON.parse(localStorage.getItem("customers")) || []).length}</h1>
          <h1 className="text-md font-bold">Vehicles: {(JSON.parse(localStorage.getItem("vehicles")) || []).length}</h1>
          {/*Uses the length of the arrays to display the count */}
          </div>
        <div className="px-8 pb-8 pt-4 col-span-2 content-center bg-base-200 h-fit w-full">
          <p className="text-center">Calculate the rent for a customer based on their selected vehicle and rental period.</p>
          <p className="text-center font-bold">Rent: ${rent}</p> {/*Displays the rent calculated using the values from the input fields */}
          <input id="name" className="text-sm px-4 py-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-gray-800 mt-2 w-full z-1" placeholder="Customer Name" />
          <input id="vehicleID" className="text-sm px-4 py-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-gray-800 mt-2 w-full z-1" placeholder="Vehicle ID" />
          <input id="period" className="text-sm px-4 py-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-gray-800 mt-2 w-full z-1" placeholder="Period in Days" />
          <button onClick={rentcalc} className="btn btn-soft btn-primary subtitle mt-2 btn-block">Calculate Rent</button>
        </div>
        </div>
    </>
  )
}

export default Loadout //Exports the Loadout page component