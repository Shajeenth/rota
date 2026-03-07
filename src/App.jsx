import { useState } from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Loadout from './pages/Loadout.jsx'
import Vehicles from './pages/Vehicles.jsx'
import Customers from './pages/Customers.jsx'

function App() {

  if (!localStorage.getItem("vehicles")) { //Checks if the local storage for vehicles exists
    localStorage.setItem("vehicles", JSON.stringify([])) //Creates an empty array, if it doesnt
  }

  if (!localStorage.getItem("customers")) { //Checks if the local storage for customers exists
    localStorage.setItem("customers", JSON.stringify([])) //Creates an empty array, if it doesnt
  }

  return (
    <>
      <Routes> //The Routes to each page of the app
        <Route path="/" element={<Home />} />
        <Route path="/loadout" element={<Loadout />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route path="/customers" element={<Customers />} />
      </Routes>
    </>
  )
}

export default App
