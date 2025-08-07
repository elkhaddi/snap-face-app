import { Routes } from '@angular/router';
import { FaceSnapsListComponent } from './face-snaps-list/face-snaps-list.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { SingleFaceSnapComponent } from './single-face-snap/single-face-snap.component';
import { NewFaceSnapComponent } from './new-face-snap/new-face-snap.component';

export const routes: Routes = [
    {
        path: 'facesSnaps/:id',
        component : SingleFaceSnapComponent
    },
    {
        path: 'facesSnaps',
        component : FaceSnapsListComponent
    },
    {
        path: '',
        component : LandingPageComponent
    },
    {
        path: 'create',
        component:NewFaceSnapComponent
    }
];
