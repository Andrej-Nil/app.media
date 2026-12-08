import {Link} from "react-router";
import './panel-header.scss';
import {LogoutButton} from "@/features/logout";

const PanelHeader = () => {
    return (
        <header className="panel-header">
            <nav className="panel-header-nav">
                <p className="panel-header-nav__title">Навигация по сайту</p>
                <div className="panel-header-nav__list">
                    <Link to="/" target="_blank" className="panel-header-nav__link">Главная</Link>
                    <Link to="/gallery" target="_blank" className="panel-header-nav__link">Галерея</Link>
                </div>
            </nav>

            <div className="panel-header__controls">
                <LogoutButton />
            </div>
        </header>
    )
}

export default PanelHeader;