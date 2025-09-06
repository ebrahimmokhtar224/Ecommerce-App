import React from 'react'
import "./hero.css"

function HeroIcons() {
    return(
        <section className='main-hero pt-3 pb-3'>
            <div className='container'>
                <div className='row'>
                    <div className='icons col-12 col-md-6 col-lg-3'>
                        <div className='icon icon-power'/>
                        <div className=' text'>
                            <h3>Fast Delivery</h3>
                            <h6>Start From $10</h6>
                        </div>
                    </div>
                    <div className='icons col-12 col-md-6 col-lg-3'>
                        <div className='icon icon-stars'/>
                        <div className=' text'>
                            <h3>Money Guarantee</h3>
                            <h6>7 Days Back</h6>
                        </div>
                    </div>
                    <div className='icons col-12 col-md-6 col-lg-3'>
                        <div className='icon icon-alarm'/>
                        <div className=' text'>
                            <h3>365 Days</h3>
                            <h6>For Free Return</h6>
                        </div>
                    </div>
                    <div className='icons col-12 col-md-6 col-lg-3'>
                        <div className='icon icon-credit_card'/>
                        <div className=' text'>
                            <h3>Payment</h3>
                            <h6>Secure System</h6>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default HeroIcons;