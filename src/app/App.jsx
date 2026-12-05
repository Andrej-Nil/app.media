import QueryProvider from "@/app/providers/QueryProvider";
import {RouterProvider} from "react-router";
import {router} from "./routes";
import './styles/app.scss'
function App() {
    return (
        <QueryProvider>
            <RouterProvider router={router} />
        </QueryProvider>

    )
}

export default App;