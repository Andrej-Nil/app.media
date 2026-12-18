import { MdOutlineSearch } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import './search-field.scss';
const SearchField = (props) => {

    const {placeholder = "Поиск"} = props;
    return (
        <div className="search-field">
            <input type="text" className="search-field__input" placeholder={placeholder}/>
            <button className="search-field__button">
                <IoSearch className="search-field__icon"/>
            </button>
        </div>
    )
}

export default SearchField;