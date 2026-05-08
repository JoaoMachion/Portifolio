import { Component, OnInit } from '@angular/core';
import { ChamadosService } from '../../services/chamados';

@Component({
  standalone: false,
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
})
export class ResumoPage implements OnInit {

  statsStatus: any = {};
  statsPrioridade: any = {};
  totalChamados: number = 0;

  constructor(private service: ChamadosService) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.carregarEstatisticas();
  }

  carregarEstatisticas() {
    this.statsStatus = this.service.contagemPorStatus();
    this.statsPrioridade = this.service.contagemPorPrioridade();
    this.totalChamados = this.service.listarChamados().length;
  }
}
