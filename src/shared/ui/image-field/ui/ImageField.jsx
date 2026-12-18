
import './image-field.scss';
import ImageFieldPlaceholder from "./ImageFieldPlaceholder";

const ImageField = () => {
    return(
        <div className="image-field">
            <div className="image-field__dropzone">

                <ImageFieldPlaceholder />

            </div>
            <p className="image-field__hint">Допустимые форматы jpeg, png, webp, gif</p>
            <p className="image-field__hint">Допустимый размер до 5 мегабайт</p>

            <input type="file" name="image" className="image-field__input"/>
        </div>
    )
}

export default ImageField;