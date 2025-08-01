import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function Post() {
  const { book, chapter } = useParams();
  const [content, setContent] = useState('');

  useEffect(() => {
    fetch(`/content/${book}/${chapter}.md`)
      .then(response => response.text())
      .then(text => setContent(text));
  }, [book, chapter]);

  return (
    <div className="post">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}

export default Post;
