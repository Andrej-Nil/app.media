import './list-toolbar.scss';
const ListToolbar = ({children}) => {
    return (
        <div className="list-toolbar block">
            {children}
        </div>
    )
}

export default ListToolbar;