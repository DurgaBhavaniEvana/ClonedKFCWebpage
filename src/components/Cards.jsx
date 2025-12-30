import React,{Component} from "react";
class Cards extends Component{
  constructor(props){
    super(props);
  }
  render(){
    return <>
    <div className="cards">
      <img src={this.props.src}></img>
      <h3>{this.props.name}</h3>
      <p>Min. Order Value {this.props.amount}</p>
      <a>View Details</a><br></br>
      <button>Apply Offer</button>
    </div>
    </>
  }
}
export default Cards;