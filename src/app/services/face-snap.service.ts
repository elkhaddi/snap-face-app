import { Injectable } from '@angular/core';
import { FaceSnap } from '../model/face-snap';
import { SnapType } from '../model/snap-type.type';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FaceSnapService {

  constructor(private readonly http:HttpClient){}

  getSnaps(): Observable<FaceSnap[]>{
    return this.http.get<FaceSnap[]>('http://localhost:3000/facesnaps');
  }

  getFaceSnapById(faceSnapId : string): Observable<FaceSnap> {
    return this.http.get<FaceSnap>(`http://localhost:3000/facesnaps/${faceSnapId}`);
  }

  snapFaceSnap(faceSnap: FaceSnap, snapType: SnapType): Observable<FaceSnap> {
    const updatedFaceSnap = {
      ...faceSnap,
      snaps: faceSnap.snaps + (snapType === 'snpa' ? 1 : -1)
    }
    return this.http.put<FaceSnap>(`http://localhost:3000/facesnaps/${faceSnap.id}`,updatedFaceSnap);
  }

  addFaceSnap(formValue: { title: string, descreption: string, imageUrl: string, location?: string }): Observable<FaceSnap>{
    const newFaceSnap = {
        ...formValue,
        snaps: 0,
        createdAt: new Date(),
        id:crypto.randomUUID().substring(0, 5)
    }
    console.log(newFaceSnap);
    return this.http.post<FaceSnap>('http://localhost:3000/facesnaps', newFaceSnap);
  }
}
