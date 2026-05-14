import { useContext, useState } from "react";
import { LibraryContext } from "../context/LibraryContext";

const AddBook = () => {
  const { addBook } = useContext(LibraryContext);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newBook = {
      id: Date.now(),
      title,
      author,
      description,
    };

    addBook(newBook);

    setTitle("");
    setAuthor("");
    setDescription("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Book</h2>

      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>

      <button type="submit">Add Book</button>
    </form>
  );
};

export default AddBook;