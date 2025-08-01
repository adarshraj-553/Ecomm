import Input from "../../components/input/input"
import "./Colors.css"
 function Colors({handlebtn}) {
  return (
    <section>
      <h2 className="category-title colors-title" >Colors</h2>
       
       <label className="category-label">
         <input onClick={handlebtn} value="" type="radio" name="test"/>
         <span className="category-options all" ></span>All
       </label>
  
       <Input 
        handleradio={handlebtn}
        title="Black"
        value="black"
        color="black"
       />
       <Input 
        handleradio={handlebtn}
        title="Blue"
        value="blue"
        color="blue"
       />
       <Input 
        handleradio={handlebtn}
        title="Red"
        value="red"
        color="red"
       />
       <Input 
        handleradio={handlebtn}
        title="White"
        value="white"
        color="rgb(236,237,223)"
       />
      


       
    </section>
  )
}
export default Colors;