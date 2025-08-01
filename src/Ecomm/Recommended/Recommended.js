import "./Recommended.css";
import Buttons from "../components/buttons/Buttons";


 function Recommended({handlebtn}) {
  return (
    <div className="recom">
      <h4 className="recom-title">Recommended</h4>
      
     
      <Buttons 
       handlebtn={handlebtn} 
       title="All" 
       value="" />
      <Buttons 
       handlebtn={handlebtn}
       title="Nike"
       value="Nike"
      />
      <Buttons 
       handlebtn={handlebtn}
       title="Puma"
       value="Puma"
      />
      <Buttons 
       handlebtn={handlebtn}
       title="Vans"
       value="Vans"
      />
      <Buttons 
       handlebtn={handlebtn}
       title="Adidas"
       value="Adidas"
      />

    </div>
  )
}

export default Recommended;