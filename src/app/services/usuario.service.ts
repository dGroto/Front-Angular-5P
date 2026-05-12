import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from '../models/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {

  private apiAuth = 'https://backend.dua.dev.br:8443/backend/auth';
  private api = 'https://backend.dua.dev.br:8443/backend/usuarios';


  constructor(private http: HttpClient) { }


  save(usuario: Usuario) {
    return this.http.post<string>(`${this.apiAuth}/cadastrar`, usuario, { responseType: 'text' as 'json' });
  }

  listar() {
    return this.http.get<Usuario[]>(`${this.api}/findAll`);
  }




  delete(id: number) {
    return this.http.delete(`${this.api}/delete/${id}`, {
      responseType: 'text'
    });
  }

}
