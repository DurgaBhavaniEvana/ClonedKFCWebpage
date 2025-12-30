import React,{Component} from "react";
import NavBar from "./components/NavBar";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";

class KfcFile extends Component{
  render(){
    return <>
    <NavBar/>
    <Menu/>
    <About/>
    <Footer/>
    </>
  }
}
export default KfcFile;