import React from 'react'
import '../Component/Envato.css'

const Envato = () => {
  return (
    <div className='overall'>
      <div className='envato'>
        <img className='envato-img' src='https://public-assets.envato-static.com/assets/logos/envato_market-dd390ae860330996644c1c109912d2bf63885fc075b87215ace9b5b4bdc71cc8.svg'></img>
        <button className='button'><a className='buynow' href='https://themeforest.net/checkout/113024564/create_account' >Buynow</a></button>
      </div>
      <div className='blue'>
        <div className="blue-second">Until the end of the sale:   684 Days 11Hours 37Minutes 20 </div>
        <div className="">Buy one get one free on  first order|</div>
        <div className='option'>
          <img className='location' src='https://cdn-icons-png.flaticon.com/128/4867/4867728.png'></img>
          Track Your Order</div>
        <div className='option'>Order Tracking </div>
        <div className='option'> About US</div>
        <div className=''>
          <select className='option'>
            <option value="1">Eng</option>
            <option value="1">Japan</option>
            <option value="1">French</option>
            <option value="1">Germany</option>
            <option value="1">Tirupathur</option>
          </select>
        </div>
        <div className=''>
          <select className='option'>
            <option className='option' value="1">USD</option>
            <option value="1">Yen</option>
            <option value="1">Frence</option>
            <option value="1">EURO</option>
            <option value="1">BDT</option>
          </select>
        </div></div>
      <br></br>

      <div className='market'>
        
          <img src='https://wowtheme7.com/tf/marketpro/assets/images/logo/logo.png'></img>
<div className='all'>
          <select className='categories'>
            <option value="1">All Categories</option>
            <option value="1">Grocery</option>
            <option value="1">Breakfast&Dairy</option>
            <option value="1">Vegtables</option>
            <option value="1">Milk&Dairy</option>
          </select>

          <input className='search' placeholder='search for broducts,categories or brands...'></input>                  
            <img className='profile' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL4Psm5mvT_0osMg8PDU5C1E2J3pXlefh0fw&s'></img>Profile
            <img className='profile' src='data:image/png;base64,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'></img>   Wishlist
            <img className='profile' src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAVoPohKgt0KPH2JcMHRPKBSILS2kdOSHSvDaVMOH-RR0WjEHtwuBvD18&s'></img>   Cart
          </div>

        </div><hr></hr>
      <div className='home'>
        <div className='shop'>
          <select className='browse' >
            <option value="1">Browse categories</option>
            <option value="2">Vegtables</option>
            <option value="1">Milk&cake</option>
            <option value="2">Grocery</option>
            <option value="2">Drinks</option>
            <option value="2">Beauty</option>
          </select>

          <select className='shop'>
            <option value="">Home</option>
            <option value="">Home</option>
            <option value="">Home</option>
          </select>


          <select className='shop'>
            <option value="">Shops</option>
            <option value="">Home</option>
            <option value="">Home</option>
          </select>


          <select className='shop'>
            <option value="">Pages</option>
            <option value="">Home</option>
            <option value="">Home</option>
          </select>



          <select className='shop'>
            <option value="">Vendors</option>
            <option value="">Home</option>
            <option value="">Home</option>
          </select>


          <select className='shop'>
            <option value="">Blog</option>
            <option value="">Home</option>
            <option value="">Home</option>
          </select>Contact us</div>


        <div className='help'>
          Need any help.! Contact US<br></br>
          <div className='number'>(+2)07081998</div>
        </div>


      </div>
























    </div >

  )
}

export default Envato