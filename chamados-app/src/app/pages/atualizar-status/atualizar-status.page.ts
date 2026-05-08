import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

/**
 * Tela de Atualização de Status.
 * Permite alterar o status e a observação de um chamado existente.
 */
@Component({
  standalone: false,
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
})
export class AtualizarStatusPage implements OnInit {

  chamado: any = null;

  novoStatus: string = '';
  novaObservacao: string = '';

  erroObservacao: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ChamadosService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    this.carregarChamado();
  }

  carregarChamado() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      this.chamado = this.service.buscarChamadoPorId(id);

      if (this.chamado) {
        this.novoStatus = this.chamado.status;
        this.novaObservacao = this.chamado.observacao;
      }
    }
  }

  async salvar() {
    this.erroObservacao = false;

    if (!this.novaObservacao.trim()) {
      this.erroObservacao = true;
      const toast = await this.toastCtrl.create({
        message: 'A observação é obrigatória.',
        duration: 2500,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    if (this.chamado) {
      this.service.atualizarStatus(this.chamado.id, this.novoStatus, this.novaObservacao);

      const toast = await this.toastCtrl.create({
        message: '✅ Status atualizado com sucesso!',
        duration: 2000,
        color: 'success',
        position: 'top'
      });
      toast.present();

      this.router.navigate(['/detalhes-chamado', this.chamado.id]);
    }
  }

  cancelar() {
    if (this.chamado) {
      this.router.navigate(['/detalhes-chamado', this.chamado.id]);
    } else {
      this.router.navigate(['/lista-chamados']);
    }
  }
}
