

const Bookshelf = ( {books , handleChange , handleSubmit}) => {
   
    return (
        <> 
    <div className="bookshelfDiv">
  <div className="formDiv">
    <h3>Add a Book</h3>
    <form onSubmit = {handleSubmit} > 
      
      <input value={books.title} name='title' onChange={handleChange}></input>
      <input value={books.author} name='author' onChange={handleChange}></input>
      <button type ='submit'>Submit your details</button>
      </form>

  </div>
  <div className="bookCardsDiv"> 

      {books.map((element , index)=> {
          return (
            <div>
             {element.title}
             <br/>
             
           {element.author}

           <br/>
           <br/>
            </div>
          )
      })}

  </div>
</div>
</>
    )


}



export default Bookshelf

