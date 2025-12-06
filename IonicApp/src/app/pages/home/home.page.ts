import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [IonicModule, CommonModule, RouterModule],
})
export class HomePage {

  showHome = true;

  constructor(private router: Router) {
    // Verifica /home/profile
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe(() => {
      this.showHome = !this.router.url.includes('/home/profile');
    });
  }

  goToProfile() {
    (document.activeElement as HTMLElement)?.blur();

    this.router.navigateByUrl('/home/profile');
  }

  logout() {
    (document.activeElement as HTMLElement)?.blur();

    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }
}
