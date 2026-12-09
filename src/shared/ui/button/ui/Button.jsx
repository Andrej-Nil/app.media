import './button.scss';
const Button = (props) => {
    const {
        children,
        className,
        ...propsButton
    } = props;
    return (
        <button className={`btn ${className ?? ''}`} {...propsButton}>{children}</button>
    )
}

export default Button;