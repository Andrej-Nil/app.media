import {createBrowserRouter} from "react-router";
import PrivateRoute from "@/app/routes/guards/PrivateRoute";
import PublicRoute from "@/app/routes/guards/PublicRoute";
import {
    Layout,
    PanelLayout,
    PanelCategoriesLayout,
    PanelImagesLayout
} from "@/app/layouts";
import {LoginPage} from "@/pages/login";
import {RegistrationPage} from "@/pages/registration";
import Wrapper from "@/app/layouts/layout/Wrapper";
import GalleryPage from "@/pages/gallery/GalleryPage";
import {Dashboard} from "@/pages/panel/dashboard";
import {CategoriesIndexPage} from "@/pages/panel/categories";
import {ImagesIndexPage, ImagesCreatePage} from "@/pages/panel/images";

export const router = createBrowserRouter([

    {
        path: '/',
        element: <Wrapper />,
        children: [
            {
                element: <PrivateRoute />,
                children: [
                    {
                        element: <Layout />,
                        children: [
                            { index: true, element: <h1>Home</h1> },
                            { path: 'gallery', element: <GalleryPage /> },
                        ]
                    },
                    {
                        path: 'panel',
                        element: <PanelLayout />,
                        children: [
                            { index: true, element: <Dashboard /> },
                            {
                                path: 'categories',
                                element: <PanelCategoriesLayout />,
                                children: [
                                    { index: true, element: <CategoriesIndexPage /> },
                                    { path: 'create', element: <h1>create</h1> },
                                    { path: 'sort', element: <h1>sort</h1> },
                                ]
                            },
                            { path: 'tags', element: <h1>tags</h1> },
                            {
                                path: 'images',
                                element: <PanelImagesLayout />,
                                children: [
                                    { index: true, element: <ImagesIndexPage /> },
                                    { path: 'create', element: <ImagesCreatePage />},
                                    { path: 'sort', element: <h1>sort</h1> },
                                ]
                            },
                        ]
                    }
                ]
            },
            {
                element: <PublicRoute />,
                children: [
                    { path: 'sign-in', element: <LoginPage /> },
                    { path: 'registration', element: <RegistrationPage /> }
                ]
            },
        ]

    }

]);
