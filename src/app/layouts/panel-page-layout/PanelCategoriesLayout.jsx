import {Outlet} from "react-router";
import PanelPageLayout from "./PanelPageLayout";
import {PanelPageNav, PanelPageNavItem} from "@/shared/ui/panel";

const PanelCategoriesLayout = () => {
    return (
        <PanelPageLayout>
            <PanelPageNav>
                <PanelPageNavItem to="/panel/categories" text="Список категорий"/>
                <PanelPageNavItem to="/panel/categories/create" text="Добавить категорию"/>
                <PanelPageNavItem to="/panel/categories/sort" text="Сортировка"/>
            </PanelPageNav>
            <Outlet />
        </PanelPageLayout>
    )
}

export default PanelCategoriesLayout;