import "./Price.css";
import Input from "../../components/input/input";

function Price({handlebtn}) {
  return (
    <section>
     <h2 className="category-title price-title">Price</h2>
       
       <label className="category-label">
         <input onClick={handlebtn} value="" type="radio" name="All"/>
         <span className="category-options"></span>ALL
       </label>
      <Input 
        handleradio={handlebtn} 
        title="$0 - $50"
        value={50}
      />
      <Input 
        handleradio={handlebtn} 
        title="$50 - $100"
        value="100"
      />
      <Input 
        handleradio={handlebtn} 
        title="$100 - $150"
        value="150"
      />
      <Input 
        handleradio={handlebtn} 
        title="Above $150"
        value="200"
      />
      
    </section>
  )
}
export default Price;
