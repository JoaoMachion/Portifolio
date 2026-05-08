import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChamadosService } from '../../services/chamados';

/**
 * Tela de listagem de chamados.
 * Exibe todos os chamados do array com filtro por status.
 */
@Component({
  standalone: false,
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
})
export class ListaChamadosPage implements OnInit {

  /** Status selecionado no filtro (vazio = todos) */
  filtroStatus: string = '';

  constructor(
    private service: ChamadosService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  /** Recarrega a lista sempre que a tela é exibida (ionViewWillEnter) */
  ionViewWillEnter(): void {
    // Força re-renderização ao retornar para a tela
  }

  /** Retorna os chamados filtrados pelo status selecionado */
  chamadosFiltrados(): any[] {
    const todos = this.service.listarChamados();
    if (!this.filtroStatus) return todos;
    return todos.filter(c => c.status === this.filtroStatus);
  }

  /** Navega para os detalhes do chamado selecionado */
  verDetalhes(id: number): void {
    this.router.navigate(['/detalhes-chamado', id]);
  }
}
