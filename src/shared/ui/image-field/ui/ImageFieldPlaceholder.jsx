import { IoImageOutline } from "react-icons/io5";
import './image-field.scss';
const ImageFieldPlaceholder = () => {
    return (
        <div className="image-field__placeholder">
            <IoImageOutline className="image-field__icon"/>
            <p className="image-field__message">Перетащите изображение сюда<br/>или<br/>кликните для выбора</p>
        </div>
    )
}

export default ImageFieldPlaceholder;