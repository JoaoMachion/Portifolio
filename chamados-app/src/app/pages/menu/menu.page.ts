import { Component } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Tela de Menu Principal.
 * Exibida após o login, contém botões de navegação para todas as seções.
 */
@Component({
  standalone: false,
  selector: 'app-menu',
  templateUrl: './menu.page.html',
  styleUrls: ['./menu.page.scss'],
})
export class MenuPage {

  constructor(private router: Router) {}

  /** Navega para a rota informada */
  navegar(rota: string): void {
    this.router.navigate([rota]);
  }

  /** Retorna à tela de login (sair do sistema) */
  sair(): void {
    this.router.navigate(['/login']);
  }
}
