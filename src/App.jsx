import { useState } from 'react'
import './App.css'   
import Musics from "./Route_library/Musics";
import Movie from "./Route_library/Movie";
import Magazines from "./Route_library/Magazine";
import { NavLink } from 'react-router-dom'
import { BrowserRouter as Router ,Route,Routes} from 'react-router-dom'
function App() {
   return (
    <div >
   <Router>
    <header>🎵Media❤️</header>
    <nav>
        <NavLink to='/'></NavLink>
        <NavLink to='/musics'>Musics</NavLink>
        <NavLink to='/magazines'>Magazines</NavLink>
        <NavLink to='/movies'>Movies</NavLink>
    </nav>
    <Routes>
      <Route path='/' element={<Musics />}/>
      <Route path='/musics' element={<Musics />}/>
      <Route path='/magazines' element={<Magazines />}/>
      <Route path='/movies' element={<Movie />}/>
    </Routes>
   </Router>
    
  </div>
  )
}

export default App
