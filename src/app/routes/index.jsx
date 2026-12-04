import {createBrowserRouter} from "react-router";
import Layout from "@/app/layout/Layout";
import PrivateRoute from "@/app/routes/guards/PrivateRoute";
import PublicRoure from "@/app/routes/guards/PublicRoure";
import {LoginPage} from "@/pages/login";
import {RegistrationPage} from "@/pages/registration";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            {
                element: <PrivateRoute />,
                children: [
                    {index: true, element: <h1>Private</h1>}
                ]
            }

        ]
    },
    {
        element: <PublicRoure />,
        children: [
            { path: '/sign-up', element: <LoginPage /> },
            { path: '/registration', element: <RegistrationPage /> }
        ]

    }

]);