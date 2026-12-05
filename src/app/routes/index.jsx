import {createBrowserRouter, Navigate} from "react-router";
import Layout from "@/app/layout/Layout";
import PrivateRoute from "@/app/routes/guards/PrivateRoute";
import PublicRoute from "@/app/routes/guards/PublicRoute";
import {LoginPage} from "@/pages/login";
import {RegistrationPage} from "@/pages/registration";
import Wrapper from "@/app/layout/Wrapper";
import GalleryPage from "@/pages/gallery/GalleryPage";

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

// {
//     path: '/',
//     element: <Layout />,
//     children: [
//         {
//             element: <PrivateRoute />,
//             children: [
//                 {index: true, element: <h1>Private</h1>}
//             ]
//         }
//
//     ]
// },
// {
//     element: <PublicRoute />,
//     children: [
//         { path: '/sign-up', element: <LoginPage /> },
//         { path: '/registration', element: <RegistrationPage /> }
//     ]
//
// }
