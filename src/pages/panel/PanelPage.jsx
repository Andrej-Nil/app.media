import './panel-page.scss';

const PanelPage = ({title, children}) => {

    return (
        <div className="panel-page">
            <title>{`Панель - ${title}`}</title>
            <h1 className="page-title h1">{title}</h1>
            <div className="page-title__content">
                {children}
            </div>
        </div>
    )

}
export default PanelPage;