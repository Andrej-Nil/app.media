import {PanelPageNav, PanelPageNavItem} from "@/shared/ui/panel";
const PanelCategoryNav = () => {
    return(
        <PanelPageNav>
            <PanelPageNavItem to="/panel/categories" text="Список категорий"/>
            <PanelPageNavItem to="/panel/categories/create" text="Добавить категорию"/>
            <PanelPageNavItem to="/panel/categories/sort" text="Сортировка"/>
        </PanelPageNav>
    )
}

export default PanelCategoryNav;