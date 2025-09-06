
import React from 'react'
import "./hero.css"
import Carousel from 'react-bootstrap/Carousel';
import { Button } from 'react-bootstrap';

function Hero() {
    return(
        <section className='container pt-5 pb-4'>
            <div className='row'>
                <div className='slider ps-0 col-md-8'>
                    <Carousel slide={false} className='mt-2' indicators={false}>
                        <Carousel.Item>
                            <img className="img-fluid" src="/images/banner-15.jpg" alt="banner" />
                            <Carousel.Caption className='text'>
                                <h5>LIFESTYLE COLLECTION</h5>
                                <h1>MEN</h1>
                                <h4>SALE UP TO <span>30% OFF</span> </h4>
                                <p>Get Free Shipping On Orders Over $99.00</p>
                                <Button variant="dark">SHOP NOW</Button>
                            </Carousel.Caption>
                        </Carousel.Item>
                        <Carousel.Item>
                            <img className='img-fluid' src="/images/banner-25.jpg" alt="banner"/>
                            <Carousel.Caption className='text'>
                                <h5>LIFESTYLE COLLECTION</h5>
                                <h1>WOMEN</h1>
                                <h4>SALE UP TO <span>30% OFF</span> </h4>
                                <p>Get Free Shipping On Orders Over $99.00</p>
                                <Button variant="dark">SHOP NOW</Button>
                            </Carousel.Caption>
                        </Carousel.Item>
                    </Carousel>
                </div>
                <div className='product col-md-4'>
                    <div className='row'>
                        <Carousel slide={false} controls={false} indicators={false} className='mt-2 col-md-12 col-6'>
                            <Carousel.Item>
                                <img className='img-fluid' src="/images/banner-17.jpg" alt="banner"/>
                                <Carousel.Caption className='text'>
                                    <h5>NEW ARRIVALS</h5>
                                    <h4>SUMMER</h4>
                                    <h4>SALE <span>20% OFF</span></h4>
                                    <Button variant="dark" size="sm">SHOP NOW</Button>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                            
                        <Carousel slide={false} controls={false} indicators={false} className='mt-2 col-md-12 col-6'>
                            <Carousel.Item>
                                <img className='img-fluid' src="/images/banner-16.jpg" alt="banner"/>
                                <Carousel.Caption className='text'>
                                    <h5>GAMING 4K</h5>
                                    <h4>DESKTOP &</h4>
                                    <h4>LAPTOPS</h4>
                                    <Button variant="dark" size="sm">SHOP NOW</Button>
                                </Carousel.Caption>
                            </Carousel.Item>
                        </Carousel>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Hero;
