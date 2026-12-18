import {SearchField} from "@/shared/ui/search-field";
import {ListToolbar} from "@/shared/ui/list-toolbar";

const CategoriesIndexPage = () => {
    return (
        <div className="panel-page">
            <title>Панель - Категории</title>
            <h1 className="page-title h1">Категории</h1>
            <div className="page-title__content">
                <ListToolbar>
                    <SearchField placeholder="Поиск по категориям..."/>
                </ListToolbar>
            </div>
        </div>
    )
}

export default CategoriesIndexPage;