import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { map, Observable, tap } from 'rxjs';
import { FaceSnap } from '../model/face-snap';
import { AsyncPipe, DatePipe, NgIf, UpperCasePipe } from '@angular/common';
import { FaceSnapService } from '../services/face-snap.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-face-snap',
  imports: [
    ReactiveFormsModule,
    NgIf,
    UpperCasePipe,
    DatePipe,
    AsyncPipe
  ],
  templateUrl: './new-face-snap.component.html',
  styleUrl: './new-face-snap.component.css'
})
export class NewFaceSnapComponent implements OnInit{

  faceSnapForm!: FormGroup;
  faceSnapPreview$!: Observable<FaceSnap>;
  urlRegex!: RegExp;

  constructor(private readonly formBuilder : FormBuilder,private faceSnapServie:FaceSnapService,private router:Router) {
    
  }

  ngOnInit(): void {
    this.urlRegex = /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)/;
    this.faceSnapForm = this.formBuilder.group(
      {
        title: [null, Validators.required],
        description: [null, Validators.required],
        imageUrl: [null, [Validators.required, Validators.pattern(this.urlRegex)]],
        location: [null]
      },
      {
        updateOn :'blur'
      }
    );
    this.faceSnapPreview$ = this.faceSnapForm.valueChanges;
  }

  onSubmitForm() {
    this.faceSnapServie.addFaceSnap(this.faceSnapForm.value).pipe(
      tap(()=> this.router.navigateByUrl('facesSnaps'))
    ).subscribe();
  }

}
