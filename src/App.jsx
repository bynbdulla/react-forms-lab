// src/App.jsx
import './index.css'
import Form from './components/Form'
import Books from './components/Books'
import { useState } from "react";

const App = () => {
  const [books, setBooks] = useState([])
return (
    <div>
      <h1>My BookShelf</h1>
      <Form books={books} setBooks={setBooks} />
      <Books books={books} />
    </div>
  );
};

export default App;
