import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from './Pages/About.jsx'
import Blog from './Pages/Blog.jsx'
import Contact from './Pages/Contact.jsx'
import PageNotFound from './Pages/PageNotFound.jsx'

const router = createBrowserRouter([
  { path: '/about', element: <About/> },
  { path: '/blog', element: <Blog/> },
  { path: '/blog/:title', element: <Blog/> },
  { path: '/contact', element: <Contact /> },

  { path: '*', element: <PageNotFound />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
