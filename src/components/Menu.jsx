import React,{Component} from "react";

let menu=[
  {
   image:"https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill",
   name:"CHICKEN BUCKETS"
  },
  {
   image:"https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill",
   name:"BURGERS"
  },
  {
   image:"https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill",
   name:"SNACKS"
  },
  {
   image:"https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill",
   name:"RICE BOWLZ"
  }
];
let menus=[
  {
    image:"https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill",
    name:"GOLD EDITION"
  },
  {
    image:"https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill",
    name:"BOX MEALS"
  },
  {
    image:"https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill",
    name:"VARIETY BUCKETS"
  },
  {
    image:"https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill",
    name:"VEG"
  }
];
class Menu extends Component{
  render(){
    return <>
    <div id="browse-title-container">
       <h1 id="browse-menu">BROWSE MENU CATEGORIES</h1>
       <span></span>
    </div>
    <div id="menu-container">
    <div id="menu-container-one">
      <div id="menu-sub-container-one">
        <img id="all-in-one-img" src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill"></img>
        <h3><b>EPIC BUCKET OF THE DAY</b></h3>
      </div>
      <div id="menu-sub-container">
       {menus.map(menu=><div className="menu-card">
      <img className="menu-img" src={menu.image}></img>
      <h3>{menu.name}</h3>
    </div>
    )}
      </div>
    </div>
    
      <div id="menu-card-container">
    {menu.map(menus=><div className="menu-card">
      <img className="menu-img" src={menus.image}></img>
      <h3>{menus.name}</h3>
    </div>
    )}
    </div>
     <div id="menu-3-container">
      <div className="menu-card">
        <img className="menu-img" src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill"></img>
        <h3>BEVERAGE & DESSERTS</h3>
      </div>
      <img id="its-finger" src="https://online.kfc.co.in/static/media/Finger_lickInDesk.a7d05386.svg"></img>
    </div>
    </div>
    </>
  }
}
export default Menu;