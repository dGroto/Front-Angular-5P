import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../../../models/usuario';
import { UsuarioService } from '../../../services/usuario.service';
import Swal from 'sweetalert2';
import { LoginService } from '../../../auth/login.service';

@Component({
  selector: 'app-listar',
  imports: [],
  templateUrl: './listar.component.html',
  styleUrl: './listar.component.scss'
})
export class ListarComponent {

  
  loginService = inject(LoginService);

 usuarios: Usuario[] = [];

  constructor(private usuarioService: UsuarioService) {}

  carregarUsuarios(): void {
    console.log(this.loginService.getUsuarioLogado());
  this.usuarioService.listar().subscribe(res => {
    this.usuarios = res;
  });
}

  ngOnInit(): void {
  this.carregarUsuarios();
}

  deletar(id: number) {

  Swal.fire({
    title: 'Tem certeza?',
    text: 'Você não poderá reverter isso!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sim, deletar!',
    cancelButtonText: 'Cancelar'
  }).then((result) => {

    if (result.isConfirmed) {

      this.usuarioService.delete(id)
        .subscribe({
          next: () => {

            Swal.fire({
              title: 'Deletado!',
              text: 'Usuário removido com sucesso.',
              icon: 'success',
              timer: 1500,
              showConfirmButton: false
            });

            this.carregarUsuarios();
          },

          error: () => {
            Swal.fire({
              title: 'Erro!',
              text: 'Não foi possível deletar o usuário.',
              icon: 'error'
            });
          }
        });

    }

  });
}
}