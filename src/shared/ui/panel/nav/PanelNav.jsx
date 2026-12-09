import {NavLink} from "react-router";
import './panel-nav.scss';

const PanelNav = () => {
  return (
      <div className="panel-nav">
          <NavLink to="/panel"  className="panel-nav__item" end>
              Сводка
          </NavLink>
          <NavLink to="/panel/categories"  className="panel-nav__item">
              Категории
          </NavLink>
          <NavLink to="/panel/tags"  className="panel-nav__item">
              Теги
          </NavLink>
          <NavLink to="/panel/images"  className="panel-nav__item">
              Изображения
          </NavLink>

      </div>
  )
};

export default PanelNav;