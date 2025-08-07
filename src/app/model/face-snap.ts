import { SnapType } from "./snap-type.type";

export class FaceSnap {

    location?: string;
    id: string;

    constructor(
        public title: string, 
        public descreption: string,
        public createdAt: Date,
        public snaps: number,
        public imageUrl: string,
    ) { 
        this.id = crypto.randomUUID().substring(0, 10);
    }
    
    addSnaps(): void {
        this.snaps++;
    }

    removeSnaps(): void {
        this.snaps--;
    }

    private setLocation(location: string):void {
        this.location = location;
    }

    withLocation(location: string | undefined): this {
        if (location) {
         this.setLocation(location);   
        }
        return this;
    }

    snap(snapType:SnapType): this {
        /* if (snapType === 'snpa') {
            this.addSnaps();
        } else if (snapType === 'unSnap') {
            this.removeSnaps();
        } */
        snapType === 'snpa' ? this.snaps++ : this.snaps--;
        return this;
    }
}