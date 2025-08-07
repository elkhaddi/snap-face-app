import { Component, Input } from '@angular/core';
import { FaceSnap } from '../model/face-snap';
import {UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-snap-face',
  imports: [
    UpperCasePipe
  ],
  templateUrl: './snap-face.component.html',
  styleUrl: './snap-face.component.css'
})
export class SnapFaceComponent {
  @Input() faceSnap!: FaceSnap; // "!" = trust me, I know what I’m doing

  constructor(private readonly route : Router){}

  onView(): void {
    this.route.navigateByUrl(`facesSnaps/${this.faceSnap.id}`);
  }

}
