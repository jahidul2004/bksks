import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";

const routes = [
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                path: "/",
                element: <Home />,
            },
        ],
    },
];

export default routes;
