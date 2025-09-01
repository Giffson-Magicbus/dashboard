import React from 'react'
import Header from './components/header/Header'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Error404 from './pages/Error404'
import Country from './components/Country'
import Dashboard from './pages/Dashboard'
import Profile from './components/dashboard/Profile'
import Setting from './components/dashboard/Setting'
import Bookmarks from './components/dashboard/Bookmarks'
const App = () => {
  return (
   <BrowserRouter>
   <Header />
   <Routes>
    <Route path='/' index exact  element={<Home />}/>
    <Route path='/about'  element={<About />}/>
    <Route path='/contact'  element={<Contact />}/>
    <Route path='/country/:name' element={<Country/>}/>
    <Route path='/dashboard' element={<Dashboard/>}>
      <Route path='profile' element={<Profile/>}/>
      <Route path='setting' element={<Setting/>}/>
      <Route path='bookmarks' element={<Bookmarks/>}/>
     </Route>
    <Route path='*' element={<Error404/>}/>
   </Routes>
   </BrowserRouter>
  )
}

export default App