import "./Category.css";
import Input from "../../components/input/input";

 function Category({handlebtn}) {
  return (
    <section>
      <h2 className="category-title"> Category</h2>

      <div>
       <label className="category-label">
         <input  onClick={handlebtn} value="" type="radio" name="All"/>
         <span className="category-options"></span>ALL
       </label>

       <Input 
       handleradio={handlebtn}
       value="sneakers"
       title="Sneakers"
        />
         <Input 
          handleradio={handlebtn}
          value="sandals"
          title="Sandals"
        />
         <Input 
         handleradio={handlebtn}
         value="flats"
         title="Flats"
        />
         <Input 
         handleradio={handlebtn}
         value="heels"
         title="Heels"
        />
      </div>
    </section>
  )
}
export default Category;