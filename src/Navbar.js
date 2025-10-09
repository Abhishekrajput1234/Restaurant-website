import "./Style.css";
import { Link } from "react-router-dom";
export default function Navbarpage(){

    return(<>
      <nav class="navbar navbar-expand-lg  bg-primary">
  <div class="container">
     <a class="navbar-brand text-white fs-4" href="#">Hungry Hut</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-4">
        <li class="nav-item">
          <Link className="nav-link text-white" to="/" aria-current="page" href="#">Home</Link>
        </li>
       
        <li class="nav-item dropdown">
          <Link className="nav-link dropdown-toggle text-white" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Menu
          </Link>
          
          <ul class="dropdown-menu">
            <li><Link className="dropdown-item" href="#">Indain food</Link></li>
            <li><Link className="dropdown-item" href="#">chines food </Link></li>
            
            <li><Link className="dropdown-item" href="#">indo-chinese</Link></li>
          </ul>
        </li>

         <li class="nav-item ">
          <Link to="/Gallery" className="nav-link text-white" >Gallery</Link>
        </li>


         <li class="nav-item ">
          
          <Link to="/About" className="nav-link text-white" >About us</Link>
        </li>

         <li class="nav-item ">
          <Link to="/contact" className="nav-link text-white" >Contact</Link>
        </li>

        </ul>
        </div>
        
        </div>
</nav>



        </>)
    
}