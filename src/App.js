import { useState } from "react";

import Navigation from "./Ecomm/Navigation/Navigation";
import Products from "./Ecomm/Products/Products";
import Recommended from "./Ecomm/Recommended/Recommended";
import Sidebar from "./Ecomm/Sidebar/Sidebar";
import data from "./Ecomm/database/data";
import Card from "./Ecomm/components/card/card";


const App = () => {
   
//for button and radio click filter    
const [selected, setSelected] = useState(null);

// const handlebtn = (evt) => setSelected(evt.target.value);
// console.log(selected);

const handlebutton = (evt) => setSelected(evt.target.value);

// for input search filter
const [inputval, setInputval] = useState("");

const handleinput = (evt) => setInputval(evt.target.value);

// ---------------------------------------------------------------------------------------------------------------------------

const filterdata = data.filter((d) => d.title.toLocaleLowerCase().
                   indexOf(inputval.toLocaleLowerCase())!== -1 );

function filteredData(data,selected,inputVal) {
   let sortedProducts = data; 

   if(inputVal){
     sortedProducts = filterdata;
   }

   if(selected) {
    sortedProducts = sortedProducts.filter(({newPrice, company,
                    color,category}) =>
                    (
                      newPrice === selected ||
                      company === selected ||
                      color === selected ||
                      category === selected 
                     
                    ));
   }

   return sortedProducts;
}

console.log(data);
const res = filteredData(data,selected,inputval); 
console.log(res);
return<>
   <Sidebar handlebutton={handlebutton}/>
   <Navigation inputval={inputval} handleinput={handleinput}/>
   <Recommended handlebtn={handlebutton}/>
   <Products res={res} />

 </>

}

export default App;
