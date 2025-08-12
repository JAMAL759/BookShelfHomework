// src/App.jsx
import Bookshelf from "./components/Bookshelf/Bookshelf";
import { useState } from "react";



const App = () => {

const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

const[newBook , setNewBook] = useState ({
  title: '',
  author: ''
})

const hanldeChnage = (e) => {
  console.log("Chane handler has run!");
  setNewBook({...newBook, [e.target.name]: e.target.value});
  console.log(newBook);
}

const hanldeSubmit = (event) => {
  event.preventDefault()
  console.log("Form has been submitted");
  setBooks(books => [ ... books , {title: newBook.title , author: newBook.author}])
  console.log(books)
}



return (
  <>
  <h1> My BookShelf </h1>

    <h3>Add a Book</h3>

<Bookshelf books = {books} handleChange={hanldeChnage} handleSubmit={hanldeSubmit} />




  </>
)
};

export default App;