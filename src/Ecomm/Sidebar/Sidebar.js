import Category from "./Category/Category";
import Colors from "./Colors/Colors";
import Price from "./Price/Price";
import "./sidebar.css";

 function Sidebar({handlebutton}) {
  return (
   <section className="side-bar">
     <div className="logo-container">
        <h2 className="logo">Fastfoot</h2>
     </div>
    
    <Category handlebtn={handlebutton}/>
    <Price handlebtn={handlebutton}/>
    <Colors handlebtn={handlebutton}/>

   </section>
  )
}

export default Sidebar;
