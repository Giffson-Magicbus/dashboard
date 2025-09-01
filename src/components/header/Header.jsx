import React from 'react'
import {Link, useNavigate} from 'react-router-dom'
import './Header.css'
const Header = () => {

  const navigate = useNavigate();

  const goTo = (path) => {
    navigate(path)
  }

  return (
    <div className='Header'>
        <div className="container mx-auto flex gap-4 justify-between">
            <h3>Router-dom</h3>
            <nav className='flex gap-4 '>
                <Link to='/'>Home</Link>
                 <Link to='/about'>About</Link>
                  <Link to='/contact'>Contact</Link>
             <Link to='/services'>Services</Link>
             <button onClick={()=> goTo('/dashboard')}>Dashbaord</button>
     
            </nav>
        </div>
    </div>
  )
}

export default Header