import {LogoutButton} from "@/features/logout";
import './header.scss';
import {Link} from "react-router";
const Header = () => {
    return (
        <div className="header">
            <div className="header__inner container">
                <div className="header__content">
                    <div className="header-nav">
                        <Link to="/gallery">Галерея</Link>
                        <Link to="/panel" target="_blank">Панель</Link>
                    </div>
                    <div className="header__controls">
                        <LogoutButton />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Header