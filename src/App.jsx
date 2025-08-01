import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import BookList from './pages/BookList';
import ChapterList from './pages/ChapterList';
import Post from './pages/Post';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/book/:book" element={<ChapterList />} />
          <Route path="/book/:book/chapter/:chapter" element={<Post />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;