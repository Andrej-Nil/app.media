import './panel-sidebar.scss';
import {PanelNav} from "@/shared/ui/panel";

const PanelSidebar = () => {
    return (
        <div className="panel-sidebar">
            <div className="sidebar__top">
                <p className="panel-sidebar__title">Панель управления</p>
            </div>
            <div className="panel-sidebar__body">
                 <PanelNav />
            </div>

        </div>
    )
}

export default PanelSidebar;