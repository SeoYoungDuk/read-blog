import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const modules = import.meta.glob('/public/content/**/*.md');
    const bookSet = new Set();
    for (const path in modules) {
      const parts = path.split('/');
      if (parts.length === 5) { // '/public/content/book-name/chapter.md'
        bookSet.add(parts[3]);
      }
    }
    setBooks(Array.from(bookSet));
  }, []);

  return (
    <div>
      <h1>Books</h1>
      <ul>
        {books.map(book => (
          <li key={book}>
            <Link to={`/book/${book}`}>{book.replace(/-/g, ' ')}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;