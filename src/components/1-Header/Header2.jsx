import React, { useState } from 'react'
import { NavDropdown } from 'react-bootstrap';
function Header2 () {
    const [selected, setSelected] = useState("All Categories")
    const selectHandler = (value) => {
        setSelected(value)
    }
    return(
        <div className='container main pt-3 pb-3 ps-0 pe-0'>
            <div className='row d-flex align-items-center justify-content-between'>
                <div className='left col-md-2 text-start'>
                        <div className='icon-cart fs-4 mb-1'/>
                        <h6>E-commerce</h6>
                </div>
                <div className='cente col-10 ms-2 ms-md-0 col-md-8 d-flex align-items-center justify-content-between'>
                    <div className='icon d-flex align-items-center'>
                        <div className='icon-search text-center'/>
                        <input type="text" placeholder='Search...'/>
                    </div>
                    <div className='category'>
                        <NavDropdown title={selected} id="basic-nav-dropdown"  className='drop'>
                        <NavDropdown.Item href="#action/3.1" onClick={() => selectHandler("All Categories")}>All Categories</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.1" onClick={() => selectHandler("Jewelery")}>Jewelery</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.2" onClick={() => selectHandler("Clothes")}>Clothes</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.3" onClick={() => selectHandler("Electronics")}>Electronics</NavDropdown.Item>
                    </NavDropdown>
                    </div>
                </div>
                <div className='right col-md-2 text-md-end text-sm-start mt-2'>
                        <a href='#'>
                        <span className='icon-cart p-0'/>
                        </a>
                        <a href='#'>
                        <span className='icon-user'/>
                        </a>
                </div>
        </div>
    </div>
    )
}
export default Header2;