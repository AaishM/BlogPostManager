
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Home from './pages/Home'
import CreatePost from './pages/CreatePost'
import ViewPost from './pages/ViewPost'
import EditPost from './pages/EditPost'
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <header className="navbar">
                    <h2>The Storyline</h2>

                    <nav>
                        <Link to="/">Home</Link>
                        <Link to="/create">Create Post</Link>
                    </nav>
                </header>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<CreatePost />} />
                    <Route path="/posts/:id" element={<ViewPost />} />
                    <Route path="/posts/:id/edit" element={<EditPost />} />
                </Routes>

                <ToastContainer
                    position="top-right"
                    autoClose={3000}
                    hideProgressBar={false}
                    newestOnTop
                    closeOnClick
                    pauseOnHover
                    theme="colored"
                />
            </div>
        </BrowserRouter>
    )
}

export default App
