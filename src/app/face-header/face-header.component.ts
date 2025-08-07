import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-face-header',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './face-header.component.html',
  styleUrl: './face-header.component.css'
})
export class FaceHeaderComponent {

}
