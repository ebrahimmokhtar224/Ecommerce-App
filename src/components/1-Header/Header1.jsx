import React, { useEffect, useState } from "react";
import "./header.css";
import { NavDropdown } from "react-bootstrap";

function Header1() {
    const [selected, setSelected] = useState("EN")
    const [theme, setTheme] = useState(window.localStorage.getItem("currentMode"))
    const selectHandler = (value) => {
        setSelected(value)
    }
    useEffect(()=> {
    if (theme === "dark") {
        document.body.classList.remove("light")
        document.body.classList.add("dark")
    } else if (theme === "light") {
        document.body.classList.remove("dark")
        document.body.classList.add("light")
    }
    },[theme])
    return (
        <div className="top-header pt-2 pb-2" id="up">
        <div className="container ps-0 pe-0">
            <div className="row">
            <div className="left col-6 d-flex align-items-center">
                <div className="logo d-flex justify-content-center align-items-center">
                hot
                </div>
                <p>Free Express Shipping</p>
            </div>
            <div className="right col-6">
                <button className="mode" onClick={() => {
                    if (theme === "light") {
                    window.localStorage.setItem("currentMode", "dark")
                    setTheme(window.localStorage.getItem("currentMode"))
                    } else if (theme === "dark") {
                        window.localStorage.setItem("currentMode", "light")
                        setTheme(window.localStorage.getItem("currentMode"))
                    }
                }}>
                    {theme==="dark"? (<span className="icon-moon"/>): (<span className="icon-sun"/>)}
                </button>
                <button className="dropp">
                    <NavDropdown title={selected} id="basic-nav-dropdown">
                        <NavDropdown.Item href="#action/3.1"  onClick={() => selectHandler("EN")}>EN</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.1" onClick={() => selectHandler("AR")}>AR</NavDropdown.Item>
                    </NavDropdown>
                </button>
                <a href="https://www.facebook.com/ebrahim.mokhtar.912631">
                <button className="icon-facebook2"></button>
                </a>
                <a href="https://www.instagram.com/ebrahim_mokhtar_22">
                <button className="icon-instagram"></button>
                </a>
                <a href="#">
                <button className="icon-twitter"></button>
                </a>
            </div>
            </div>
        </div>
        </div>
    );
}
export default Header1;
