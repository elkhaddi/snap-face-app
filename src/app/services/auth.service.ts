import { Injectable } from "@angular/core";

@Injectable({
    providedIn:'root'
})
export class AuthService {
    private readonly token: string = 'fakeToken';

    getToken(): string{
        return this.token;
    }
}