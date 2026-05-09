import { Routes } from '@angular/router';
import { UserList } from './user-list/user-list';
import { AddUser } from './add-user/add-user';
import { EditUser } from './edit-user/edit-user';

export const routes: Routes = [
    { path: '', redirectTo: 'users', pathMatch: 'full' }, // must be 'full'
    { path: 'users', component: UserList },
    { path: 'users/add', component: AddUser },
    { path: 'users/edit/:id', component: EditUser }
];
