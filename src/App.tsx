import { BrowserRouter, Routes, Route } from 'react-router';
import BookPage from './components/Admin/Books/BookPage/BookPage';
import Layout from "./Layout";
import Home from './components/Home/home';
import Profile from './components/Profile/profile';
import "./App.css";
import NewsFeed from './components/News/News';
import NewsDetail from './components/NewsDetail/NewsDetail';
import Books from './components/Admin/Books/Books';
import ProtectedAdminRoute from './hooks/ProtectedAdminRoute';
import ProtectedUserRoute from './hooks/ProtectedUserRoute';
import AdminNews from './components/Admin/News/News';
import Requests from './components/Admin/Requests/Requests';
import Read from './components/Read/Read';
import ReadBook from './components/ReadBook/ReadBook';
import Library from './components/Library/Library';

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route element={<ProtectedUserRoute />}>
            <Route path="/read" element={<Read />} />
            <Route path="/read/:meta" element={<ReadBook />} />
            <Route path="/library" element={<Library />} />
            <Route path="/news" element={<NewsFeed />} />
            <Route path="/news/:meta" element={<NewsDetail />} />
          </Route>
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element= {<ProtectedAdminRoute />}>
            <Route path="books" element={<Books />} />
            <Route path="books/:id" element={<BookPage />} />
            <Route path="news" element={<AdminNews />} />
            <Route path="requests" element={<Requests />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;