import {Button} from "@/shared/ui/button";
import {Link} from "react-router";

import FormLoader from "@/shared/ui/form/ui/FormLoader";
import  './form.scss';
const Form = (props) => {

    const {
        noValidate,
        children,
        title,
        text,
        btnText,
        to,
        toText = "Перейти",
        isLoading,
        loaderText,
        error,
        onSubmit,
        className = ""
    } = props;
    return (
        <form noValidate={noValidate} className={`form ${className}`.trim()} onSubmit={onSubmit}>

            {isLoading && <FormLoader text={loaderText} />}

            {title && <p className="form__title">{title}</p>}

            {text && <p className="form__message">{text}</p>}



            <div className="form__body">
                {children}
            </div>

            <div className="form__bottom">
                <Button
                    type="submit"
                    className="btn--primary"
                >
                    {btnText}
                </Button>

                {to && <Link to={to} className="form__link">{toText}</Link>}
            </div>

            {error && <p className="form__error">{error}</p>}
        </form>
    )
}
//
// Form.Bottom = ({children}) => {
//     if(!children) return null;
//     return <div className="form__bottom">{children}</div>;
// }

export default Form;

