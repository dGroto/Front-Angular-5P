import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../../../auth/login.service';

@Component({
    selector: 'app-menu-admin',
    imports: [CommonModule, RouterModule],
    templateUrl: './menu-admin.component.html',
    styleUrls: ['./menu-admin.component.scss']
})
export class MenuAdminComponent {
  isSidenavVisible = true; // Controla se a barra aparece

  
   loginService = inject(LoginService);

   constructor(private router: Router) {}

  toggleSidenav() {
    this.isSidenavVisible = !this.isSidenavVisible;
  }

  logout() {
  this.loginService.removerToken();
  this.router.navigate(['/login']);
}

  }
