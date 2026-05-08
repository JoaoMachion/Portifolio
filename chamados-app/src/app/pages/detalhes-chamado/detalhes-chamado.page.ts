import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

/**
 * Tela de Detalhes do Chamado.
 * Exibe as informações completas de um chamado específico (buscado pelo ID).
 */
@Component({
  standalone: false,
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
})
export class DetalhesChamadoPage implements OnInit {

  chamado: any = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.carregarChamado();
  }

  carregarChamado() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = parseInt(idParam, 10);
      this.chamado = this.service.buscarChamadoPorId(id);
    }
  }

  irParaAtualizacao() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  async excluir() {
    const alert = await this.alertCtrl.create({
      header: 'Excluir Chamado',
      message: `Tem certeza que deseja excluir o chamado #${this.chamado.id}? Esta ação não pode ser desfeita.`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            this.service.excluirChamado(this.chamado.id);
            const toast = await this.toastCtrl.create({
              message: '🗑️ Chamado excluído com sucesso.',
              duration: 2000,
              color: 'dark',
              position: 'top'
            });
            toast.present();
            this.router.navigate(['/lista-chamados']);
          }
        }
      ]
    });
    await alert.present();
  }
}
