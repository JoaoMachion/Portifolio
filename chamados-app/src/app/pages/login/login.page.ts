import { Component } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Tela de Login
 * Valida usuário e senha antes de permitir o acesso ao sistema.
 * Neste projeto de estudo, qualquer usuário e senha não vazios são aceitos.
 */
@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {

  /** Valor do campo usuário */
  usuario: string = '';
  /** Valor do campo senha */
  senha: string = '';

  /** Flags de erro por campo */
  erroUsuario: boolean = false;
  erroSenha: boolean = false;

  /** Mensagem de erro geral */
  erroGeral: string = '';

  constructor(private router: Router) {}

  /**
   * Valida os campos e redireciona para o menu principal
   * se ambos estiverem preenchidos.
   */
  entrar(): void {
    // Reseta erros anteriores
    this.erroUsuario = false;
    this.erroSenha = false;
    this.erroGeral = '';

    // Validações simples
    if (!this.usuario.trim()) {
      this.erroUsuario = true;
    }
    if (!this.senha.trim()) {
      this.erroSenha = true;
    }

    if (this.erroUsuario || this.erroSenha) {
      this.erroGeral = 'Preencha todos os campos para continuar.';
      return;
    }

    // Navega para o menu principal
    this.router.navigate(['/menu']);
  }
}
