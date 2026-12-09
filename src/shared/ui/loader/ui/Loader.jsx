import UseAnimations from "react-useanimations";
import {loading2} from "react-useanimations/icons";

import "./loader.scss";

const Loader = () => {
    return (
        <div className="loader">
            <UseAnimations className="loader__icon" animation={loading2} size={64} />
        </div>

    )
}

export default Loader;