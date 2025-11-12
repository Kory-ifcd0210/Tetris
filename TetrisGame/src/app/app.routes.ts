import { Routes } from '@angular/router';
import { BoardComponent } from './components/board/board.component';

export const routes: Routes = [
    {   path: '', redirectTo: 'board', pathMatch: 'full' }, 
    {   path: 'board', component: BoardComponent },
    {   path: '**', redirectTo: 'board' }
];
