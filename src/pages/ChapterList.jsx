import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

function ChapterList() {
  const { book } = useParams();
  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    const modules = import.meta.glob('/public/content/**/*.md');
    const chapterSet = new Set();
    for (const path in modules) {
      const parts = path.split('/');
      if (parts.length === 5 && parts[3] === book) {
        chapterSet.add(parts[4].replace('.md', ''));
      }
    }
    setChapters(Array.from(chapterSet));
  }, [book]);

  return (
    <div>
      <h1>{book.replace(/-/g, ' ')}</h1>
      <ul>
        {chapters.map(chapter => (
          <li key={chapter}>
            <Link to={`/book/${book}/chapter/${chapter}`}>{chapter.replace(/-/g, ' ')}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ChapterList;