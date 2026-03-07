import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Table from './components/Table.jsx'
import Customer from './components/classes/Customer.js'
import CustomerManager from './components/classes/CustomerManager.js'

function Customers() {
  //Creates a customer manager and fills it with instances of the customers from local storage
  let [customers, setCustomers] = useState(JSON.parse(localStorage.getItem("customers")) || [])
  let customerManager = new CustomerManager()

  for (let i = 0; i < customers.length; i++) {
    customerManager.insert(new Customer(customers[i][0], customers[i][1], customers[i][2], customers[i][3]));
  }

  function createFile() {
    const blob = new Blob([customers.map(customer => customer.join(",")).join("\n")], {type: "text/csv"}); //Creates a blob from the customers array, and converts it into a csv file
    const url = URL.createObjectURL(blob); //Creates a url to download the csv file
    const csvDownload = document.createElement("a"); //Creates a link to download the file
    csvDownload.href = url; //Sets the link to the url of the csv file
    csvDownload.download = "customers.csv"; //Sets the blob to be downloaded from the link
    document.body.appendChild(csvDownload); //Adds the link to the body
    csvDownload.click(); //Clicks the link automatically
    document.body.removeChild(csvDownload); //Removes the link
    URL.revokeObjectURL(url); // Revokes the url to free up memory
  }

  function addCustomer(){
    const customer = [ //Gets all the input values for the new customer
              document.getElementById('name').value,
              document.getElementById('phoneNumber').value,
              document.getElementById('email').value,
              document.getElementById('address').value
            ]
    if (!customer[0] || !customer[1] || !customer[2] || !customer[3]) {
      alert("All fields are required") //Checks if all fields are filled
    }
    else if (customerManager.checkInside(customer[0])) {
      alert("Customer name must be unique"); //Checks if the customer name is unique
    }
    else{
      customerManager.insert(new Customer(...customer)) //Inserts the new customer into the customer manager
      setCustomers(customerManager.toArray()) //Updates the React page
      localStorage.setItem("customers", JSON.stringify(customerManager.toArray())) //Updates the local storage
    }
  }

  function deleteCustomer(){
    const name = document.getElementById('deleteName').value;
    customerManager.delete(name); //Deletes the customer from the customer manager
    setCustomers(customerManager.toArray()); //Updates the React page
    localStorage.setItem("customers", JSON.stringify(customerManager.toArray()));// Updates the local storage
  }

  return (
    <>
      <Navbar />
      <div className="m-4">
        <div className="p-8 content-center bg-base-200 h-fit">
          {/* Main buttons and input fields for customer management */}
          <button onClick={()=>document.getElementById('my_modal_2').showModal()} className="btn btn-soft btn-primary subtitle mt-2 btn-block">Add Customer</button>
          <input id="deleteName" className="text-sm px-4 py-2.5 rounded-full bg-white/10 outline-1 -outline-offset-1 outline-gray-800 mt-2 w-full z-1" placeholder="Customer's Name to Remove" />
          <button onClick={deleteCustomer} className="btn btn-soft btn-primary subtitle mt-2 btn-block">Remove Customer</button>
          <button className="btn btn-soft btn-primary subtitle mt-2 btn-block" onClick={createFile}>Download CSV</button>
        </div>
      </div>
      {/* Table for displaying customers */}
      <Table 
        headers={["Name", "Phone Number", "Email", "Address"]}
        data={customers}
      />
      <dialog id="my_modal_2" className="modal"> {/* Modal for adding a new customer */}
        <div className="modal-box w-11/12 max-w-5xl">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          <h3 className="font-bold text-lg">Add Customer</h3>
          <form method="dialog">
            <input type="text" id="name" placeholder="Name" className="input w-full mt-4" />
            <input type="text" id="phoneNumber" placeholder="Phone Number" className="input w-full mt-4" />
            <input type="text" id="email" placeholder="Email" className="input w-full mt-4" />
            <input type="text" id="address" placeholder="Address" className="input w-full mt-4" />
            <button className="btn btn-primary mt-4 w-full" onClick={addCustomer}>Add Customer</button>
          </form>
          
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </>
  )
}

export default Customers