import { Routes } from '@angular/router';
import { Profile } from './profile/profile';
// import { Authentication } from './authentication/authentication';

export const routes: Routes = [
    // {
    //     path: "",
    //     component: Authentication
    // },
    {
        path: "",
        redirectTo: "missoes",
        pathMatch: 'full'
    },
    {
        path: "missoes",
        loadChildren: () => import("./missions/missions.routes").then(routes => routes.routes)
    },
    {
        path: "loja",
        loadChildren: () => import("./store/store.routes").then(routes => routes.routes)
    },
    {
        path: "profile",
        component: Profile
    }
];
