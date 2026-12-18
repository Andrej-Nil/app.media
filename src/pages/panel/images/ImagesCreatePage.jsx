import {ImageCreateForm} from "@/features/panel/images";
import PanelPage from "../PanelPage";

const ImagesCreatePage = () => {
    return (
       <PanelPage title="Добавить изображение">
           <ImageCreateForm />
       </PanelPage>
    )
}

export default ImagesCreatePage;