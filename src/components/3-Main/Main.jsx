import React, { useEffect, useState } from "react";
import "./main.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import StaticRating from "./Rating";
import Modal from "react-bootstrap/Modal";
import { motion } from "motion/react"

function Main() {
    // Model React Bootstrap
    const [show, setShow] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const handleShow = (product) => {
        setSelectedProduct(product);
        setShow(true);
    };
    const handleClose = () => {
        setShow(false);
        setSelectedProduct(null);
    };
    // Button Active
    const [activeIndex, setActiveIndex] = useState(0);
    // Filter For Products
    const filterProducts = (item) => {
        if (activeIndex === 0)
            return true;
        else if (activeIndex === 1) {
            return item.category === "men's clothing";
        } else if (activeIndex === 2) {
            return item.category === "women's clothing";
        } else if (activeIndex === 3) {
            return item.category === "electronics";
        } else if (activeIndex === 4) {
            return item.category === "jewelery";
        }
        return true;
    }
        // API 
    const apiUrl = 'https://fakestoreapi.com/products';
    const [products, setProducts] = useState([]);
    const getAllProducts = () => {
        fetch((apiUrl))
        .then((res) => res.json())
        .then((data) => setProducts(data))
    }
    // API Get Product 
        useEffect(() => {
        getAllProducts()
    },[])
    return (
        <main className="pt-5 pb-5">
        <div className="container">
            <div className="list d-flex justify-content-between align-items-center">
            <div className="text">
                <h3>Selected Products</h3>
                <h6>All Our New Arrivals In A Exclusive Brand Selection</h6>
            </div>
            <div className="filter">
                {
                    ["All Products", "Men's Clothing", "Women's Clothing", "Electronics", "Jewelery"].map((item, index) => {
                        return(
                            <button
                            key={index}
                            className={activeIndex === index ? "active" : ""}
                            onClick={() => setActiveIndex(index)}
                            >{item}</button>
                        )
                    })
                }
                {/* <button
                className={activeIndex === 0 ? "active" : ""}
                onClick={() => setActiveIndex(0)}
                >
                All Products
                </button>
                <button
                className={activeIndex === 1 ? "active" : ""}
                onClick={() => setActiveIndex(1)}
                >
                Men's Clothing
                </button>
                <button
                className={activeIndex === 2 ? "active" : ""}
                onClick={() => setActiveIndex(2)}
                >
                Women's Clothing
                </button>
                <button
                className={activeIndex === 3 ? "active" : ""}
                onClick={() => setActiveIndex(3)}
                >
                Electronics
                </button>
                <button
                className={activeIndex === 4 ? "active" : ""}
                onClick={() => setActiveIndex(4)}
                >
                Jewelery
                </button> */}
            </div>
            </div>
            <section className="row">
            {/* Filter Plus map */}
            {products.filter(filterProducts).map((item) => {
                return (
                <motion.div
                initial={{ transform: "scale(0)"}}
                animate={{ transform: "scale(1)"}}
                transition={{ type: "spring", stiffness: 50, duration: 1.6}}
                key={item.id} className="product col-12 col-md-6 col-lg-4 mt-5">
                    <Card className="card">
                    <Card.Img variant="top" src={item.image} />
                    <Card.Body className="main-body">
                        <Card.Title className="title fw-bold fs-3 d-flex justify-content-between align-items-center">
                        {item.title.split(" ").slice(0, 3).join(" ")}
                        <h4 className="price m-0 fw-bold">${item.price}</h4>
                        </Card.Title>
                        <Card.Text className="sub-text">
                        {item.description.split(" ").slice(0, 30).join(" ")}
                        </Card.Text>
                        <Card.Footer className="footer d-flex justify-content-between align-items-center">
                        <Button className="showModel" onClick={() => handleShow(item)}>
                            <span className="icon-cart" />
                            Add To Cart
                        </Button>
                        <div className="rating">
                            <StaticRating rating={item.rating.rate} />
                        </div>
                        </Card.Footer>
                    </Card.Body>
                    </Card>
                </motion.div>
                );
            })}
            {/* Model Products */}
            {
                selectedProduct && (
                                <Modal show={show} className="model" onHide={handleClose} centered>
                                    <Modal.Header className="icon-cross" onClick={handleClose}>
                                    </Modal.Header>
                                        <div className="img d-flex justify-content-center align-items-center">
                                            <img className="img-fluid" src={selectedProduct.image} alt="imgModel" />
                                        </div>
                                        <div className="model-body d-flex align-items-center">
                                            <Modal.Body className="text">
                                            <Modal.Title className="title mb-2 fw-bold" >{selectedProduct.title}</Modal.Title>
                                            <h4 className="price">Price: ${selectedProduct.price}</h4>
                                            <p className="sub-text mt-4">{selectedProduct.description}</p>
                                                    <span className="sub-img"><img className="img-fluid" src={selectedProduct.image} alt="Img Model" /></span>
                                                    <span className="sub-img"><img className="img-fluid" src={selectedProduct.image} alt="Img Model" /></span>
                                            </Modal.Body>
                                        <Modal.Footer className="align-self-start">
                                        <Button className="ms-0" variant="secondary" onClick={handleClose}>
                                            Close
                                        </Button>
                                        <Button className="d-flex align-items-center" variant="primary" onClick={handleClose}>
                                            <span className="pe-2 icon-cart" /> Buy Now
                                        </Button>
                                        </Modal.Footer>
                                        </div>
                                </Modal>
                )
            }
            
            </section>
        </div>
        </main>
    );
}

export default Main;
