import { useState } from "react";

function App() {
  const [books, setBooks] = useState([
    { id: 1, title: "Clean Code", author: "Robert C. Martin" },
    { id: 2, title: "Atomic Habits", author: "James Clear" },
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  function addBook(e) {
    e.preventDefault();

    if (!title || !author) return;

    const newBook = {
      id: Date.now(),
      title,
      author,
    };

    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  }

  function removeBook(id) {
    setBooks(books.filter(book => book.id !== id));
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="bg-white w-full max-w-xl p-6 rounded shadow">
        <h1 className="text-2xl font-bold text-center mb-4">
          Library Management UI
        </h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        {/* Add Book Form */}
        <form onSubmit={addBook} className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Book title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            className="border p-2 rounded w-1/2"
          />
          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={e => setAuthor(e.target.value)}
            className="border p-2 rounded w-1/2"
          />
          <button className="bg-blue-600 text-white px-4 rounded">
            Add
          </button>
        </form>

        {/* Book List */}
        {filteredBooks.length === 0 ? (
          <p className="text-gray-500 text-center">
            No books found
          </p>
        ) : (
          <ul className="space-y-3">
            {filteredBooks.map(book => (
              <li
                key={book.id}
                className="flex justify-between items-center border p-3 rounded"
              >
                <div>
                  <p className="font-semibold">{book.title}</p>
                  <p className="text-sm text-gray-600">{book.author}</p>
                </div>

                <button
                  onClick={() => removeBook(book.id)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
