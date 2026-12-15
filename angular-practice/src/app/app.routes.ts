import { Routes } from '@angular/router';
import { Home } from './component/home/home';   
import { Login } from './component/login/login'; 
import { Apicalling } from './component/apicalling/apicalling';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'login', component: Login },
  {path: 'apicalling' component: Apicalling }
];

