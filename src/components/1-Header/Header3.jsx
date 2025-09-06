import React, { useState } from "react";
import { NavDropdown } from "react-bootstrap";

function Header3() {
    const [showModel, setShowModel] = useState(false)
    const [openIndex, setOpenIndex] = useState(null)
    const [selected, setSelected] = useState(
        <>
        <span className="icon-database" /> Categories
        </>
    );
    const selectHandler = (iconClass, value) => {
        setSelected(
        <>
            <span className={iconClass} /> {value}
        </>
        );
    };
    return (
        <div className="container header-3 ps-0 pe-0 pb-4">
            <div className="row mt-4">
                <div className="col-md-4 col-4 ps-3 pe-0 left d-flex align-items-centerd-flex justify-content-start align-items-center">
                <ul className="p-0 m-0">
                    <li className="list">
                        <NavDropdown className="drop" title={selected} id="basic-nav-dropdown">
                            <NavDropdown.Item onClick={() => selectHandler("icon-database", "Categories")}>
                            <span className="icon-database" /> Categories
                            </NavDropdown.Item>
                            <NavDropdown.Item onClick={() => selectHandler("icon-pedal_bike", "Bikes")}>
                            <span className="icon-pedal_bike" /> Bikes
                            </NavDropdown.Item>
                            <NavDropdown.Item onClick={() => selectHandler("icon-laptop", "Electronics")}>
                            <span className="icon-laptop" /> Electronics
                            </NavDropdown.Item>
                            <NavDropdown.Item onClick={() => selectHandler("icon-archive", "Books")}>
                            <span className="icon-archive" /> Books
                            </NavDropdown.Item>
                            <NavDropdown.Item onClick={() => selectHandler("icon-gamepad", "Games")}>
                            <span className="icon-gamepad" /> Games
                            </NavDropdown.Item>
                        </NavDropdown>
                    </li>
                </ul>
                </div>
                <div className="col-md-8 col-8 p-0 pe-3 right d-flex justify-content-end align-items-center">
                    <span className="icon-menu" onClick={() => setShowModel(true)}/>
                    <section>
                                <ul className="main-list row">
                                        {[
                                            {mainLink: "Home", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                            {mainLink: "Mega Menu", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                            {mainLink: "Full Screen Menu", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                            {mainLink: "Pages", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                            {mainLink: "User Account", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                            {mainLink: "Vendor Account", subLink: ["Dashboard", "Products", "Orders", "Profile"]},
                                        ].map((item,index) => {
                                        return(
                                            <li key={index} className="col-1"
                                            onMouseEnter={() =>
                                                    setOpenIndex(openIndex === index ? null : index) // يفتح او يقفل حسب اللي داس عليه
                                            }
                                            onMouseLeave={() => 
                                                setOpenIndex(false)
                                            }
                                            >
                                                <a href="#">{item.mainLink}</a>
                                                <span
                                                    className="icon-keyboard_arrow_down"
                                                />
                                                {openIndex === index && ( // الشرط هنا خاص بكل li
                                                        <ul className="drop-list">
                                                            {item.subLink.map((link, i) => (
                                                                <li key={i}>
                                                                <a href="#">{link}</a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                )}
                                            </li>
                                        )
                                    })}
                                </ul>
                    </section>
                </div>
                {
                    showModel &&(
                        <div className="menu">
                            <div className="list d-flex justify-content-center align-items-center">
                                <ul className="main-list">
                                    <li>
                                        <a href="#"></a> <button className="icon-cross" onClick={() => {
                                            setShowModel(false)
                                            setOpenIndex(false)
                                        }}/>
                                    </li>
                                        {[
                                            {mainLink: "Home", subLink: ["Link 1", "Link 2", "Link 3"]},
                                            {mainLink: "Mega Menu", subLink: ["Link 1", "Link 2", "Link 3"]},
                                            {mainLink: "Full Screen Menu", subLink: ["Link 1", "Link 2", "Link 3"]},
                                            {mainLink: "Pages", subLink: ["Link 1", "Link 2", "Link 3"]},
                                            {mainLink: "User Account", subLink: ["Link 1", "Link 2", "Link 3"]},
                                            {mainLink: "Vendor Account", subLink: ["Link 1", "Link 2", "Link 3"]},
                                        ].map((item,index) => {
                                        return(
                                            <li key={index}>
                                                <a href="#">{item.mainLink}</a>
                                                <span
                                                    className="icon-keyboard_arrow_down"
                                                    onClick={() =>
                                                    setOpenIndex(openIndex === index ? null : index) // يفتح او يقفل حسب اللي داس عليه
                                                    }
                                                />
                                                {openIndex === index && ( // الشرط هنا خاص بكل li
                                                    <ul className="drop-model-list">
                                                    {item.subLink.map((link, i) => (
                                                        <li key={i}>
                                                        <a href="#">{link}</a>
                                                        </li>
                                                    ))}
                                                    </ul>
                                                )}
                                            </li>
                                        )
                                    })}
                                </ul>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
}

export default Header3;
