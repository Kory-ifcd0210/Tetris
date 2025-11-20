import { Component } from '@angular/core';
import { BoardComponent } from "./components/board/board.component";

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.css',
    imports: [BoardComponent]
})
export class AppComponent {
  
  title = 'Tetris Game';


}
