import React,{Component} from "react";
import {footerData} from "../data";
class Footer extends Component{
  render(){
    return <div id="footer">
    <div id="footer-container">
    <img class="img kfc" src={footerData.brand.logo}></img>
    
    <div className="list-container">
      {footerData.columns.map(column=><>
      <ul>
        <li id="heading">{column.heading}</li>
        {column.links.map((link)=><li>{link}</li>)}
      </ul>
      </>)}
    </div>

    <div id="find-kfc-container">
      <img id="loc-image" src={footerData.extras.findStore.icon}></img>
      <a>{footerData.extras.findStore.text}</a>
    </div>

    <div id="images-container">
      {footerData.extras.appLinks.map((img)=><img className="img google" src={img.icon}></img>)}
    </div>
    </div>

    <div id="footer-end">
      <a>{footerData.copyright}</a>
      <div id="icons-container">
      {footerData.socialLinks.map((img)=><img className="icons" src={img.icon}></img>)}
    </div>

    </div>
    </div>
  }
}
export default Footer;