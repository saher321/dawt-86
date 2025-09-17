import React from 'react'
import Navbar from '../Components/Navbar'
import { useParams } from 'react-router-dom'

const Blog = () => {
    const params = useParams();
  return (
    <div>
        <Navbar />
        Blog {params.title}
    </div>
  )
}

export default Blog