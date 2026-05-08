import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { ChamadosService } from '../../services/chamados';

/**
 * Tela de Cadastro de Técnico.
 */
@Component({
  standalone: false,
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
})
export class CadastroTecnicoPage implements OnInit {

  tecnico: any = {
    nome: '',
    especialidade: '',
    contato: '',
    situacao: 'Ativo'
  };

  erros: any = {
    nome: false,
    especialidade: false,
    contato: false
  };

  constructor(
    private service: ChamadosService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async salvar() {
    Object.keys(this.erros).forEach(k => this.erros[k] = false);
    let valido = true;

    if (!this.tecnico.nome.trim()) { this.erros.nome = true; valido = false; }
    if (!this.tecnico.especialidade) { this.erros.especialidade = true; valido = false; }
    if (!this.tecnico.contato.trim()) { this.erros.contato = true; valido = false; }

    if (!valido) {
      const toast = await this.toastCtrl.create({
        message: 'Preencha todos os campos obrigatórios.',
        duration: 2500,
        color: 'danger',
        position: 'top'
      });
      toast.present();
      return;
    }

    this.service.adicionarTecnico({ ...this.tecnico });

    const toast = await this.toastCtrl.create({
      message: '✅ Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top'
    });
    toast.present();

    this.router.navigate(['/lista-tecnicos']);
  }

  cancelar() {
    this.router.navigate(['/menu']);
  }
}
