import React,{Component} from "react";

class NavBar extends Component{
  render(){
    return <>
    <div id="nav1-container">
      <hr></hr>
    <nav className="nav nav1">
    <img src="https://online.kfc.co.in/static/media/Search_Pin.e88a4d93.svg"></img>
    <p>Allow location access for local store menu and promos</p>
    <button id="btn-set-loc">Set Location</button>
    </nav>
    <hr></hr>
    </div>
    <nav className="nav nav2">
      <div id="nav2-container">
      <div id="logo-container">
      <img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"></img>
      <a><b>Menu</b></a>
      <a><b>Deals</b></a>
      </div>
      <div id="signin-container">
      <img style={{width:"20px"}} src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill"></img>
      <a>Sign In</a>
      <div id="vertial-line"></div>
      <img style={{width:"50px"}} src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg"></img>
      </div>
      </div>
      <hr></hr>
    </nav>
    <nav className="nav nav3">
    <h1>LET'S ORDER FOR DELIVERY, PICK UP, OR DINE-IN</h1>
    <button id="btn-start-order">Start order</button>
    </nav>
    </>
  }
}
export default NavBar;