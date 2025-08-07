import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [
    FormsModule
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.css'
})
export class LandingPageComponent {
  userEmailPlaceHolder: string = 'default@email.com';
  constructor(private readonly router: Router) {
    
  }
  goToSnaps(): void {
    this.router.navigateByUrl('facesSnaps');
  }
  onFormSubmit(form:NgForm): void {
    console.log(form.value);
  }
}
