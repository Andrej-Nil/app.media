import  './form.scss';
const Form = (props) => {

    const { onSubmit,  children } = props;
    return (
        <form onSubmit={onSubmit} className="form">
            <div className="form__body">
                {children}
            </div>

            <div className="form__bottom">

            </div>
        </form>
    )
}
//
// Form.Bottom = ({children}) => {
//     if(!children) return null;
//     return <div className="form__bottom">{children}</div>;
// }

export default Form;

