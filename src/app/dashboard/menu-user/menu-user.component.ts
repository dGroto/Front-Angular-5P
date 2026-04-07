import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { LoginService } from '../../auth/login.service';

@Component({
    selector: 'app-menu-user',
    imports: [CommonModule, RouterModule],
    templateUrl: './menu-user.component.html',
    styleUrl: './menu-user.component.scss'
})
export class MenuUserComponent {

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
