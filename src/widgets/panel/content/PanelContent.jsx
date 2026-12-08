import {PanelHeader} from "@/widgets/panel";
import "./panel-content.scss"

const PanelContent = ({children}) => {
    return (
        <div className="panel-content">
            <PanelHeader/>

            <div className="panel-main">
                {children}
            </div>

        </div>
    )
}

export default PanelContent;