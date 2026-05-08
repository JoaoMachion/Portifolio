import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

/**
 * Tela de Cadastro de Chamado.
 * Registra um novo chamado técnico no array do service.
 */
@Component({
  standalone: false,
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
})
export class CadastroChamadoPage implements OnInit {

  /** Objeto que representa o chamado em edição */
  chamado: any = {
    solicitante: '',
    setor: '',
    titulo: '',
    descricao: '',
    prioridade: '',
    dataAbertura: new Date().toISOString().split('T')[0],
    tecnico: '',
    status: 'Aberto',
    observacao: ''
  };

  /** Lista de técnicos disponíveis para seleção */
  tecnicos: any[] = [];

  /** Objeto de flags de erro por campo */
  erros: any = {
    solicitante: false,
    titulo: false,
    descricao: false,
    prioridade: false,
    tecnico: false
  };

  constructor(
    private service: ChamadosService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit(): void {
    // Carrega técnicos ativos para o seletor
    this.tecnicos = this.service.listarTecnicos().filter(t => t.situacao === 'Ativo' || t.situacao === 'Ativa');
  }

  /** Valida e salva o chamado no service */
  async salvar(): Promise<void> {
    // Reseta erros
    Object.keys(this.erros).forEach(k => this.erros[k] = false);

    let valido = true;

    if (!this.chamado.solicitante.trim()) { this.erros.solicitante = true; valido = false; }
    if (!this.chamado.titulo.trim())      { this.erros.titulo      = true; valido = false; }
    if (!this.chamado.descricao.trim())   { this.erros.descricao   = true; valido = false; }
    if (!this.chamado.prioridade)         { this.erros.prioridade  = true; valido = false; }
    if (!this.chamado.tecnico)            { this.erros.tecnico     = true; valido = false; }

    if (!valido) {
      const toast = await this.toastCtrl.create({
        message: 'Preencha todos os campos obrigatórios (*)',
        duration: 2500,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    // Persiste no service
    this.service.adicionarChamado({ ...this.chamado });

    const toast = await this.toastCtrl.create({
      message: '✅ Chamado cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();

    // Redireciona para a lista
    this.router.navigate(['/lista-chamados']);
  }

  /** Cancela e volta para o menu */
  cancelar(): void {
    this.router.navigate(['/menu']);
  }
}
