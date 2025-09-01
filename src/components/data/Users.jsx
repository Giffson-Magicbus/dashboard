import React from 'react'
import {Link} from 'react-router-dom'
const Users = () => {
    const country = ['japan', 'thailand','korea', 'brazil','singapore','dubai','austrila', 'china','india']
  return (
    <div>
        <h1>Users Dataset</h1>
        {
            country.map((item,index)=> (
          
                <Link key={index} to={`/country/${item}`}>{item} ,</Link>
            )
        )
        }
    </div>
  )
}

export default Users