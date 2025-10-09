import React from 'react';
import { createBrowserRouter } from "react-router";
import ErrorPage from '../pages/ErrorPage';
import MainLayouts from '../Layouts/MainLayouts';
import Home from '../pages/Home/Home';
import AllApps from '../pages/AllApps';
import AppDetails from '../pages/AppDetails';
import Installation from '../pages/Installation';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayouts,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                path: "/",
                // loader: ()=>fetch('/data.json').then(res => res.json()),
                Component: Home
            },
            {
                path: '/apps',
                Component: AllApps,
            },
            {
                path: '/appdetails/:id',
                Component: AppDetails
            },
            {
                path: '/installation',
                Component: Installation
            }
            
        ]
    },
    // {
    //     path: "*", 
    //     element: <ErrorPage />
    // },
    
]);


