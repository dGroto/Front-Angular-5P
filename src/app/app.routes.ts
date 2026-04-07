import { Routes } from '@angular/router';
import { LoginDetailsComponent } from './login/login-details/login-details.component';
import { MenuAdminComponent } from './dashboard/admin/menu-admin/menu-admin.component';
import { MenuUserComponent } from './dashboard/menu-user/menu-user.component';
import { CadastroUsuarioComponent } from './login/cadastro-usuario/cadastro-usuario.component';
import { PerfilComponent } from './dashboard/admin/perfil/perfil.component';
import { ListarComponent } from './dashboard/admin/listar/listar.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [

   { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginDetailsComponent },
  { path: 'cadastro', component: CadastroUsuarioComponent },

  // USER
  {
    path: 'dashboardUser',
    component: MenuUserComponent,
    canActivate: [authGuard],
    data: { roles: ['USER','ADMIN']}
  },

  // ADMIN
  {
    path: 'dashboardAdmin',
    component: MenuAdminComponent,
    canActivate: [authGuard],
    data: { role: 'ADMIN' },
    children: [
      { path: '', redirectTo: 'perfil', pathMatch: 'full' },
      { path: 'perfil', component: PerfilComponent },
      { path: 'listar', component: ListarComponent }
    ]
  }
];
