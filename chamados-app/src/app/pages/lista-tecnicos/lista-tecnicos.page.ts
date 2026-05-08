import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
})
export class ListaTecnicosPage implements OnInit {

  tecnicos: any[] = [];

  constructor(
    private service: ChamadosService,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.carregarTecnicos();
  }

  carregarTecnicos() {
    this.tecnicos = this.service.listarTecnicos();
  }

  async excluir(id: number, nome: string) {
    const alert = await this.alertCtrl.create({
      header: 'Remover Técnico',
      message: `Tem certeza que deseja remover ${nome}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Remover',
          role: 'destructive',
          handler: async () => {
            this.service.excluirTecnico(id);
            this.carregarTecnicos();
            const toast = await this.toastCtrl.create({
              message: 'Técnico removido com sucesso.',
              duration: 2000,
              color: 'dark',
              position: 'top'
            });
            toast.present();
          }
        }
      ]
    });
    await alert.present();
  }
}
