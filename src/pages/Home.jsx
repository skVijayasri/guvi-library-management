import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";
import BookList from "../components/BookList";
import AddBook from "../components/AddBook";

const Home = () => {
  const { books } = useContext(LibraryContext);

  return (
    <div className="container">
      <AddBook />
      <h2>Available Books</h2>
      <BookList books={books} />
    </div>
  );
};

export default Home;