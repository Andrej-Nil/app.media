import {SearchField} from "@/shared/ui/search-field";
import {ListToolbar} from "@/shared/ui/list-toolbar";

const CategoryIndexPage = () => {
    return (
        <div className="main">
            <title>Панель - Категории</title>
            <h1 className="page-title h1">Категории</h1>

                <ListToolbar>
                    <SearchField placeholder="Поиск по категориям..."/>
                </ListToolbar>


        </div>
    )
}

export default CategoryIndexPage;