import { NavLink } from 'react-router-dom';
import './style.css';

const setActive = ({isActive}) => (isActive ? "active" : "")

export function Head(){
    return <div class="header">
        <nav className="nav-c0ntainer">
            <NavLink to="/news" className={setActive}>Новости</NavLink>
            <NavLink to="/about"className={setActive}>О проекте</NavLink>
            <NavLink to="/contact"className={setActive}>Контакты</NavLink>
        </nav>
    </div>
}

export default Head;