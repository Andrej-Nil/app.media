import {Link} from "react-router";
import './panel-nav.scss';

const PanelNav = () => {
  return (
      <div className="panel-nav">
          <Link to="/panel"  className="panel-nav__item">
              Сводка
          </Link>
          <Link to="/panel/categories"  className="panel-nav__item">
              Категории
          </Link>
          <Link to="/panel/tags"  className="panel-nav__item">
              Теги
          </Link>
          <Link to="/panel/images"  className="panel-nav__item">
              Изображения
          </Link>

      </div>
  )
};

export default PanelNav;