


 function Buttons({handlebtn,title,value}) {
  return (
    <button className="buttons" 
            onClick={handlebtn} value={value}> {title} </button>
  )
}

export default Buttons;