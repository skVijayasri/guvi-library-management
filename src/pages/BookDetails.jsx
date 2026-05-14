import { useContext } from "react";
import { useParams } from "react-router-dom";
import { LibraryContext } from "../context/LibraryContext";

const BookDetails = () => {
  const { id } = useParams();

  const { books } = useContext(LibraryContext);

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return <h2>Book Not Found</h2>;
  }

  return (
    <div className="details">
      <h2>{book.title}</h2>

      <h3>Author: {book.author}</h3>

      <p>{book.description}</p>
    </div>
  );
};

export default BookDetails;