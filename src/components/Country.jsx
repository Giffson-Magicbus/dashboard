import React from 'react'
import {useParams} from 'react-router-dom'

const Country = () => {
    const {name} = useParams()
  return (
   <>
   <h1>Country Detail</h1>
    <div>selected counrty : {name}</div>
   </>
  )
}

export default Country