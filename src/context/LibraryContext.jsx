import { createContext, useEffect, useReducer } from "react";
import LibraryReducer from "./LibraryReducer";

export const LibraryContext = createContext();

const initialState = {
  books: [],
};

export const LibraryProvider = ({ children }) => {
  const [state, dispatch] = useReducer(LibraryReducer, initialState);

  // Fetch Books
  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then((res) => res.json())
      .then((data) => {
        dispatch({
          type: "SET_BOOKS",
          payload: data,
        });
      });
  }, []);

  // Add Book
  const addBook = async (book) => {
    const response = await fetch("http://localhost:5000/books", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(book),
    });

    const data = await response.json();

    dispatch({
      type: "ADD_BOOK",
      payload: data,
    });
  };

  return (
    <LibraryContext.Provider
      value={{
        books: state.books,
        addBook,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};