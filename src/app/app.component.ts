import { Component, OnInit} from '@angular/core';
import { FaceHeaderComponent } from "./face-header/face-header.component";
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [
    FaceHeaderComponent,
    RouterOutlet
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

}
