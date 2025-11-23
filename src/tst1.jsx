import "./tst1.css"

import logo from "./assets/Logo.gif"
import background from "./assets/b1.mp4"
export default function tst1 (){

  
return(


    
<div className="back">  
  <video className="video-bg" muted loop autoPlay src={background}></video>

  <div className="navbar">
    <div className="logo-overlay">
      <img src={logo} alt="" />
    </div>

    <div className="links">
      <a href="#">HOME</a>
      <a href="#">ABOUT</a>
      <a href="#">SERVICES</a>
      <a href="#">NEWS</a>
    </div>
  </div>
<div className="cont">
  <h1>
    <span style={{color:"white"}}>Your partner in    <br /> </span>
    <span className="sr-only">For</span>
    <span aria-hidden="true">
   
      <span> digital inn</span>
      <span className="stretch-o"></span>
      <span>vation</span>
    </span>

  </h1>
</div>


</div>

)

}


