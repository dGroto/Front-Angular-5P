import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { UsuarioService } from '../../services/usuario.service';
import { LoginService } from '../../auth/login.service';


@Component({
    selector: 'app-login-details',
    imports: [CommonModule, FormsModule, MdbFormsModule, RouterModule],
    templateUrl: './login-details.component.html',
    styleUrl: './login-details.component.scss'
})
export class LoginDetailsComponent {
 
  username: string = '';
  password: string = '';

  constructor(private router: Router, private loginService: LoginService) {}

 logar(): void {

    const login = {
    username: this.username,
    password: this.password
  };

  this.loginService.logar(login)
    .subscribe({
      next: (token) => {

        // salva o token
        this.loginService.addToken(token);

        // pega dados do token (decodificado)
        const usuario = this.loginService.getUsuarioLogado();

        if (usuario.role === 'ADMIN') {
          this.router.navigate(['/dashboardAdmin']);
        } else {
          this.router.navigate(['/dashboardUser']);
        }
      },
      error: () => {
        alert('Usuário ou senha inválidos');
      }
    });
}
}

