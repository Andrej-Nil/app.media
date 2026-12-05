import {LogoutButton} from "@/features/logout";
import './header.scss';
const Header = () => {
    return (
        <div className="header">
            <div className="header__inner container">
                <div className="header__content">
                    <LogoutButton />
                </div>
            </div>
        </div>
    )
}

export default Header