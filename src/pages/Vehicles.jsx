import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Table from './components/Table.jsx'
import VehicleManager from './components/classes/VehicleManager.js'
import Vehicle from './components/classes/Vehicle.js'

function Vehicles() {
  let [vehicles, setVehicles] = useState(JSON.parse(localStorage.getItem("vehicles")) || []) //Retrieves vehicles from local storage
  let vehicleManager = new VehicleManager() //Creates a new vehicle manager

  //Goes through local storage and fills vehicle manager with instances of the vehicles
  for (let i = 0; i < vehicles.length; i++) {
    vehicleManager.insert(new Vehicle(vehicles[i][0], vehicles[i][1], vehicles[i][2], vehicles[i][3], vehicles[i][4], vehicles[i][5]));
  }

  function createFile() {
    const blob = new Blob([vehicles.map(vehicle => vehicle.join(",")).join("\n")], {type: "text/csv"}); //Creates a blob from the vehicles array, and converts it into a csv file
    const url = URL.createObjectURL(blob); //Creates a url to download the csv file
    const csvDownload = document.createElement("a"); //Creates a link to download the file
    csvDownload.href = url; //Sets the link to the url of the csv file
    csvDownload.download = "vehicles.csv"; //Sets the blob to be downloaded from the linnk
    document.body.appendChild(csvDownload); //Adds the link to the body
    csvDownload.click(); //Clicks the link automatically
    document.body.removeChild(csvDownload); //Removes the link
    URL.revokeObjectURL(url); // Revokes the url to free up memory
  }

  function addVehicle(){
    const vehicle = [
      document.getElementById('vehicleID').value,
      document.getElementById('make').value,
      document.getElementById('model').value,
      document.getElementById('year').value,
      document.getElementById('licensePlate').value,
      document.getElementById('rentPerDay').value
    ] //Gets all the input values for the new vehicle 
    if (!vehicle[0] || !vehicle[1] || !vehicle[2] || !vehicle[3] || !vehicle[4] || !vehicle[5]) {
      alert("All fields are required") //Checks if all fields are filled
    }
    else if (!Number.isFinite(+vehicle[5])){
      alert("Rent per day must be a number"); //Checks if the rent per day is a number
    }
    else if (vehicleManager.checkInside(vehicle[0])) {
      alert("Vehicle ID must be unique"); //Checks if the vehicle ID is unique
    }
    else{
      vehicleManager.insert(new Vehicle(...vehicle)); //Inserts the new vehicle into the linked list
      setVehicles(vehicleManager.toArray()); //Updates the state of the vehicles so React updates the page
      localStorage.setItem("vehicles", JSON.stringify(vehicleManager.toArray())); //Updates the local storage 
    }
  }

  function deleteVehicle(){
    const id = document.getElementById('deleteVehicle').value;
    vehicleManager.delete(id); //Deletes the vehicle with the specified ID
    setVehicles(vehicleManager.toArray()); //Updates the state of the vehicles so React updates the page
    localStorage.setItem("vehicles", JSON.stringify(vehicleManager.toArray())); //Updates the local storage
  }

  return (
    <>
      <Navbar />
      <div className="m-4">
        <div className="p-8 content-center bg-base-200 h-fit">
          {/*The buttons and input fields for managing vehicles*/}
          <button onClick={()=>document.getElementById('my_modal_2').showModal()} /*Creates a modal when the button is clicked*/ className="btn btn-soft btn-primary subtitle mt-2 btn-block">Add Vehicle</button>
          <input id="deleteVehicle" className="text-sm px-4 py-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-gray-800 mt-2 w-full z-1" placeholder="Vehicle ID to Remove" />
          <button onClick={deleteVehicle} className="btn btn-soft btn-primary subtitle mt-2 btn-block">Remove Vehicle</button>
          <button className="btn btn-soft btn-primary subtitle mt-2 btn-block" onClick={createFile}>Download Excel</button>
        </div>
      </div>
      <Table 
        headers={["Vehicle ID", "Make", "Model", "Year", "License Plate", "Rent Per Day"]}
        data={vehicles}
      /> {/* Creates a table using props */}
      <dialog id="my_modal_2" className="modal"> {/*The form for adding a new vehicle that will only be visible when the button is clicked*/}
        <div className="modal-box w-11/12 max-w-5xl">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg">Add Vehicle</h3>
          <form method="dialog"> 
            <input type="text" id="vehicleID" placeholder="Vehicle ID" className="input w-full mt-4" />
            <input type="text" id="make" placeholder="Make" className="input w-full mt-4" />
            <input type="text" id="model" placeholder="Model" className="input w-full mt-4" />
            <input type="text" id="year" placeholder="Year" className="input w-full mt-4" />
            <input type="text" id="licensePlate" placeholder="License Plate" className="input w-full mt-4" />
            <input type="text" id="rentPerDay" placeholder="Rent Per Day" className="input w-full mt-4" />
            <button className="btn btn-primary mt-4 w-full" onClick={addVehicle}>Add Vehicle</button>
          </form>
          
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  )
}

export default Vehicles //Exports the vehicles page component