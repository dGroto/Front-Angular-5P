import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { UsuarioService } from '../../services/usuario.service';
import { FormsModule } from '@angular/forms';
import { MdbFormsModule } from 'mdb-angular-ui-kit/forms';

@Component({
  selector: 'app-cadastro-usuario',
  standalone: true,
  imports: [FormsModule, MdbFormsModule],
  templateUrl: './cadastro-usuario.component.html',
  styleUrl: './cadastro-usuario.component.scss'
})
export class CadastroUsuarioComponent {

  usuario = {
    nome: '',
    username: '',
    email: '',
    password: ''
  };

  constructor(private usuarioService: UsuarioService) { }

  save() {

    if (!this.usuario.nome || !this.usuario.username || !this.usuario.email || !this.usuario.password) {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Preencha todos os campos!'
      });
      return;
    }

  this.usuarioService.save(this.usuario).subscribe({
  next: (resposta) => {
    Swal.fire({
      icon: 'success',
      title: 'Sucesso!',
      text: resposta,
      confirmButtonColor: '#2e7d32'
    });

    this.limparFormulario();
  },

  error: () => {
    Swal.fire({
      icon: 'error',
      title: 'Erro!',
      text: 'Erro ao criar conta.'
    });
  }
});
  }


  limparFormulario() {
    this.usuario = {
      nome: '',
      username: '',
      email: '',
      password: ''
    };
  }
}


