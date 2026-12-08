import UseAnimations from "react-useanimations";
import logOut from "react-useanimations/lib/logOut";
import {Button} from "@/shared/ui/button";
import  './logout-button.scss';
import { useLogout } from "../model/useLogout";

const LogoutButton = () => {

    const logoutMutation = useLogout()

    const handleClick = () => {
        logoutMutation.mutate();
    }
    return (
        <Button title="Выйти из аккаунта" type="button" onClick={handleClick} className="btn--icon logout-button">
            <UseAnimations animation={logOut} size={20} />
        </Button>
    )
}

export default LogoutButton;
