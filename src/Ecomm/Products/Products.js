import "./Products.css";
import Card from "../components/card/card";



 function Products({res}) {
  
  return (
    <section className="card-container">{res.map(({img,title,star,reviews, prevPrice,newPrice}) =>(
       <Card 
        key={Math.random()}
        img={img}
        title={title}
        star={star}
        reviews={reviews}
        prevPrice={prevPrice}
        newPrice={newPrice}
       />
    ) )}</section>
    
  )
}

export default Products;