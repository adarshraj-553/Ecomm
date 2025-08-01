import { FaStar } from "react-icons/fa";
import { BiCartDownload } from "react-icons/bi";
import "./card.css"

 function Card({img,title,star,reviews, prevPrice,newPrice}) {
  return <section className="card">
  
        <img src={img} alt={title}/>
  
        <div className="card-info">
  
          <h5 className="card-title">{title}</h5> 
  
           <section className="card-review">
              <div>
               {star} {star} {star} {star}
              </div>
              <span className="total-rev">{reviews}</span>
           </section>
  
           <section className="card-price">
             <div className="price">
              <del>{prevPrice}</del> {newPrice}
             </div> 
              
              <BiCartDownload className="cart"/>
           </section>
  
        </div>
       </section>
}

export default Card;
