import {Outlet} from "react-router";
import PanelPageLayout from "./PanelPageLayout";
import {PanelPageNav, PanelPageNavItem} from "@/shared/ui/panel";

const PanelImagesLayout = () => {
    return (
        <PanelPageLayout>
            <PanelPageNav>
                <PanelPageNavItem to="/panel/images" text="Изображения"/>
                <PanelPageNavItem to="/panel/images/create" text="Добавить изображение"/>
                <PanelPageNavItem to="/panel/images/sort" text="Сортировка"/>
            </PanelPageNav>
            <Outlet />
        </PanelPageLayout>
    )
}

export default PanelImagesLayout;