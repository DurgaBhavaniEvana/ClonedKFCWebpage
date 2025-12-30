import React,{Component} from "react";
import {orders} from "../data"
import Cards from "./Cards";
class About extends Component{
  constructor(props){
    super(props);
  }
  render(){
    return <>
    <svg xmlns="http://www.w3.org/2000/svg" width="94" height="33" viewBox="0 0 80 42" fill="none" class="injected-svg" data-src="/static/media/Stripes_OffersIcon.891e24c1.svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <rect width="16.4103" height="41.0256" fill="#E4002B"></rect>
    <rect x="32.8203" width="16.4103" height="41.0256" fill="#E4002B"></rect>
    <rect x="63.5898" width="16.4103" height="41.0256" fill="#E4002B"></rect>
    </svg>
    <h1 id="save-more">Save More as you order</h1>
    <div id="card-container">
    {orders.map((order)=><Cards src={order.image} name={order.name} amount={order.amount}/>
    )}
    </div>
    </>
  }
}
export default About;