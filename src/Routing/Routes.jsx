import React from 'react'
import App from '../App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import About from '../Pages/About.jsx'
import Blog from '../Pages/Blog.jsx'
import Contact from '../Pages/Contact.jsx'
import PageNotFound from '../Pages/PageNotFound.jsx'

const Routes = () => {

    const router = createBrowserRouter([
        { path: '/', element: <App /> },
        { path: '/about', element: <About/> },
        { path: '/blog', element: <Blog/> },
        { path: '/blog/:title', element: <Blog/> },
        { path: '/contact', element: <Contact /> },

        { path: '*', element: <PageNotFound />}
    ]);

    return (
        <RouterProvider router={router} />
    )
}

export default Routes