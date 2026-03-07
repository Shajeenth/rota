import { useState } from 'react'


function Hero() {

    const login = () => {
        //Checks if input fields are right and changes the page, shows an alert otherwise
        if (document.querySelector(".email").value === "SampleLogin" && document.querySelector(".password").value === "SamplePassword") {
            window.location.href += "loadout";
        } else {
            alert("Invalid credentials!"); //Alerts "Invalid credentials!"
        }
    }


    return (
        <>
            <div 
                className="hero bg-base-200 min-h-screen"
                style={{
                    backgroundImage:
                    "url(./src/pages/components/assets/bgtire.png)" 
                }} /* Uses a background image for the hero */
            >
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="text-center lg:text-left pl-6">
                    <h1 className="text-9xl font-bold title">rota</h1>
                    <p className="py-6">
                        Rota is a modern and more coherent system so you can focus on your clients and vehicles with ease.
                    </p>
                    </div>
                    <div className="card bg-base-100 w-full max-w-sm shrink-0">
                    <div className="card-body"> {/* Input fields for login */}
                        <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" className="input email" placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input password" placeholder="Password" />
                        <button className="btn btn-neutral mt-4" onClick={login}>Login</button>
                        </fieldset>
                    </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Hero //Export the hero component