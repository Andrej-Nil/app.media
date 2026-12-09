import {NavLink} from "react-router";
import './panel-page-nav.scss';

const PanelPageNavItem = (props) => {
    const {to, text} = props;
    return (
        <NavLink to={to} className="panel-page-nav__item" end>{text}</NavLink>
    )
}

export default PanelPageNavItem;