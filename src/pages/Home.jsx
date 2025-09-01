import React, { useRef } from 'react'
import Users from '../components/data/Users'

const Home = () => {
  const inputRef = useRef(); // return current object

  return (
    <div>Home

      <Users/>

     <input type="text" placeholder='username' ref={inputRef} />
     <button onClick={()=> console.log(inputRef.current.value.length)}>Console Ref</button>
    </div>
  )
}

export default Home