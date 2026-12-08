import {Outlet} from "react-router";
import {PanelContent, PanelSidebar} from "@/widgets/panel";
import './panel-layout.scss';
const PanelLayout = () => {
    return(
        <div className='panel-layout'>
            <PanelSidebar />

            <PanelContent>
                <Outlet />
            </PanelContent>
        </div>
    )
}


export default PanelLayout;