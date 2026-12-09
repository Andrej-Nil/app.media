import {Link} from "react-router";
import './panel-page-nav.scss';

const PanelPageNavItem = (props) => {
    const {to, text} = props;
    return (
        <Link to={to} className="panel-page-nav__item">{text}</Link>
    )
}

export default PanelPageNavItem;