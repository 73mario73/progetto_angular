import { Routes } from '@angular/router';
import { Server } from './server/server';
import { Pokedex } from './pokedex/pokedex';
import { PageNotFound } from './page-not-found/page-not-found';
import { Welcome } from './welcome/welcome';
import { Counter } from './counter/counter';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    {path: "", component: Welcome},
    {path: "counter", component: Counter, canActivate: [authGuard]},
    {path: 'servers', component: Server, canActivate: [authGuard] },
    {path: 'pokedex', component: Pokedex, canActivate: [authGuard] },
    {path: '**', component: PageNotFound }
];
