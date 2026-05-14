import { useContext, useState } from "react";
import { LibraryContext } from "../context/LibraryContext";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";

const Search = () => {
  const { books } = useContext(LibraryContext);

  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h2>Search Books</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <BookList books={filteredBooks} />
    </div>
  );
};

export default Search;