import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div>
        404, Page not found <br />
        <Link to={"/contact"}>Go Back</Link>
    </div>
  )
}

export default PageNotFound