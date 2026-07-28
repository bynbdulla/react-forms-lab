import { useState } from "react";

const Books = ({books})=>{
return (
    <>
    <h3>Books</h3>
    {books.map((book)=>(
        <section key={book.id}>
            <h5>Title: {book.title}</h5>
            <h5>Author: {book.author}</h5>
            <hr />
        </section>
    ))}
    </>
)
}
export default Books