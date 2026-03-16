import React from 'react'
import '../Component/Second.css';
import Carousel from 'react-bootstrap/Carousel';
import Spinner from 'react-bootstrap/Spinner';



const Second = () => {
    return (
        <div>
            <div className='second'>
                <div className='background'>

                     <div className='background-image'>
                        <div className="save"> Shop Up To 50% Off On Your First Order</div>
                        <div className="daily">Daily Grocery order and Get</div>
                        <div className="daily"><span className='express'>Express</span> Delivery</div>
                        <div className='at'><button className='explore'><a className='plore' href='https://preview.themeforest.net/item/marketpro-ecommerce-multivendor-symfony-template-multipurpose/full_screen_preview/61008556'>Explore shop 🛒</a></button> Starting at<span className='price'>$60.99</span></div>

                    </div>
                    <Carousel fade>
                        <Carousel.Item>
                            <img className='grocery' src='https://wowtheme7.com/tf/marketpro/assets/images/thumbs/banner-img3.png'></img>
                        </Carousel.Item>
                        <Carousel.Item>
                            <img className='grocery' src='https://wowtheme7.com/tf/marketpro/assets/images/thumbs/banner-img1.png'></img>
                        </Carousel.Item>

                    </Carousel> 
                </div>
                    <div className='spiners'><Spinner animation="grow" /></div>
            </div>
           
    </div>

    )
}

export default Second