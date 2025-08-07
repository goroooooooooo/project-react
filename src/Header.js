import { Link } from "react-router-dom";
import './Header.css';
function Header (){
    return (
            <header>
                <nav>
                    <ul className="navList">
                        <li><Link to={"/"}>Menu</Link></li>
                        <li><Link to={"/about"}>About</Link></li>
                        <li><Link to={"/contact"}>Contact</Link></li>
                    </ul>
                </nav>
            </header>
    )
}

export default Header;