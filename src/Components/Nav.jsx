import {Link} from 'react-router-dom';
// import Home from './Home';
// import About from './About';
// import Contact from './Contact';
function Nav(){
    return(
        <>
        
        <header>

            <ul>
                <li><Link to="/" >Home</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/Contact">Contact Us</Link></li>
            </ul>

  </header>
        
        </>
        
      
    )
}


export default Nav