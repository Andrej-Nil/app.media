import UseAnimations from 'react-useanimations';
import loading4 from 'react-useanimations/lib/loading4';


const FormLoader = ({text}) => {
    return(
        <div className="form-loader">
            <UseAnimations animation={loading4} size={64} />
            {text && <p className="form-loader__text">{text}</p>}

        </div>
    )
}

export default FormLoader;