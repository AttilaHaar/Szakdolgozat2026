import { Routes } from '@angular/router';
import { Landing } from './pages/landing/landing';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Matches } from './pages/matches/matches';
import { Stats } from './pages/stats/stats';
import { Recommend } from './pages/recommend/recommend';
import { authGuard, guestGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path: '', component: Landing},
    {path: 'login', component: Login, canActivate: [guestGuard]},
    {path: 'register', component: Register, canActivate: [guestGuard]},
    {path: 'matches', component: Matches, canActivate: [authGuard]},
    {path: 'stats', component: Stats, canActivate: [authGuard]},
    {path: 'recommend', component: Recommend, canActivate: [authGuard]},
    {path: '**', redirectTo: ''}
];
