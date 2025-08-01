function Input({handleradio,value,title,color}) {
  return (
    <label className="category-label">
         <input onClick={handleradio} value={value} type="radio" name={title}/>
         <span className="category-options" style={{backgroundColor: color}}></span>{title}
       </label>
  )
}

export default Input;