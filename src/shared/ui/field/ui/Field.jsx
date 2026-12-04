import {useId} from "react";
import './field.scss';
const Field = (props) => {
    const id = useId();
    const {
        label,
        error,
        ...inputProps

    } = props;
    return (
        <div className="field">
            {label && <label className="field__label" htmlFor={id}>{label}</label>}
            {error && <p className="field__error">{error}</p>}
            <input
                className="field__input"
                id={id}
                {...inputProps}
            />
        </div>
    )
}

export default Field;