import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../model/face-snap';
import { SnapFaceComponent } from '../snap-face/snap-face.component';
import { FaceSnapService } from '../services/face-snap.service';
import { Observable} from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-face-snaps-list',
  imports: [
    SnapFaceComponent,
    AsyncPipe
  ],
  templateUrl: './face-snaps-list.component.html',
  styleUrl: './face-snaps-list.component.css'
})
export class FaceSnapsListComponent implements OnInit{
  faceSnaps!: FaceSnap[];
  faceSnaps$!: Observable<FaceSnap[]>;


  constructor(private readonly faceSnapService: FaceSnapService){}

  ngOnInit(): void {
    this.faceSnaps$ = this.faceSnapService.getSnaps();
  }
}
