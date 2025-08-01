import { FaShoppingCart, FaRegHeart } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import "./Navigation.css"

 function Navigation({handleinput, inputval}) {
  return (
    <nav>
       <div>
         <input 
           type="text" 
           placeholder="Search shoes"
           className="search-bar" 
           onChange={handleinput}
           />
       </div> 

       <div>
         <a href="#"><FaRegHeart className="nav-icons"/></a>
         <a href="#"><FaShoppingCart className="nav-icons"/></a>
         <a href="#"><CgProfile className="nav-icons"/></a>
       </div>
    </nav>
    
  )

  console.log(inputval);
}

export default Navigation;