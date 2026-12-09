import {Outlet} from "react-router";
import PanelPageLayout from "./PanelPageLayout";
import { PanelCategoryNav } from "@/pages/panel/category";

const PanelCategoryLayout = () => {
    return (
        <PanelPageLayout>
            <PanelCategoryNav />
            <Outlet />
        </PanelPageLayout>
    )
}

export default PanelCategoryLayout;