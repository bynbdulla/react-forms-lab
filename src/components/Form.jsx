import { useState } from "react";

const Form = (props) => {
  const [formData, setFormData] = useState({
    title:'',
    author:'',
  });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const newBook = {
      ...formData,
      id: crypto.randomUUID()
    };
    props.setBooks([...props.books, newBook])
    setFormData({
        title: "",
        author: ""
    })
  };

  return (
    <div className="formDiv">
      <h3>Add a book</h3>
      <form onSubmit={handleSubmit}>
        <label>Title: </label>
        <input
          type="text"
          name="title"
          onChange={handleChange}
          value={formData.title}
        />
        <br />
        <label>Author: </label>

        <input
          type="text"
          name="author"
          onChange={handleChange}
          value={formData.author}
        />
        <br />
        <button>Add Book</button>
      </form>
    </div>
  );
};
export default Form;
