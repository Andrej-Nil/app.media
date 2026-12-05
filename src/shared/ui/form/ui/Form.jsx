import  './form.scss';
import {Button} from "@/shared/ui/button";
const Form = (props) => {

    const { onSubmit,  children } = props;
    return (
        <form onSubmit={onSubmit} className="form">
            <div className="form__body">
                {children}
            </div>

            <div className="form__bottom">

            </div>

            <Button>
                Регистрация
            </Button>
        </form>
    )
}
//
// Form.Bottom = ({children}) => {
//     if(!children) return null;
//     return <div className="form__bottom">{children}</div>;
// }

export default Form;

