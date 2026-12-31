import { Routes } from '@angular/router';
import { Add } from './pages/add/add';
import { Modify } from './pages/modify/modify';
import { Delete } from './pages/delete/delete';
import { View } from './pages/view/view';
export const routes: Routes = [
{
    path:'add',
    component:Add
},
{
    path:'modify/:id',
    component:Modify
},
{
    path:'delete/:id',
    component:Delete
},
{
    path:'view',
    component:View
}



];
