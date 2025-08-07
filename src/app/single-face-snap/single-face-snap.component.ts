import { Component } from '@angular/core';
import { FaceSnapService } from '../services/face-snap.service';
import { FaceSnap } from '../model/face-snap';
import { AsyncPipe, DatePipe, LowerCasePipe, NgClass, NgIf, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-single-face-snap',
  imports: [
    NgStyle,
    DatePipe,
    TitleCasePipe,
    UpperCasePipe,
    LowerCasePipe,
    NgClass,
    RouterLink,
    AsyncPipe,
    NgIf
  ],
  templateUrl: './single-face-snap.component.html',
  styleUrl: './single-face-snap.component.css'
})
export class SingleFaceSnapComponent {


  faceSnap!: FaceSnap; // "!" = trust me, I know what I’m doing
  faceSnap$!: Observable<FaceSnap>;
  userHasSnapped!: boolean;
  snapButtonText!: string;

  constructor(private readonly faceSnapService: FaceSnapService, private readonly route:ActivatedRoute){}

  ngOnInit(): void {
    this.userHasSnapped = false;
    this.snapButtonText = "Like"
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap$ = this.faceSnapService.getFaceSnapById(faceSnapId);
  }

  onSnap(faceSnap:FaceSnap): void {
    if (this.userHasSnapped) {
      this.userHasSnapped = false;
      this.snapButtonText = "Like"
      this.faceSnap$ = this.faceSnapService.snapFaceSnap(faceSnap,'unSnap');
    } else {
      this.userHasSnapped = true;
      this.snapButtonText = "DisLike"
      this.faceSnap$ = this.faceSnapService.snapFaceSnap(faceSnap,'snpa');
    }
  }
}
