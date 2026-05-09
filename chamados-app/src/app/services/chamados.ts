import { Injectable } from '@angular/core';

/**
 * Service principal para armazenar e compartilhar dados entre as telas.
 * Não utiliza banco de dados — os dados são mantidos em arrays na memória.
 */
@Injectable({
  providedIn: 'root'
})
export class ChamadosService {

  // ─── Arrays de dados ───────────────────────────────────────────────────────

  /** Array de chamados técnicos */
  chamados: any[] = [
    {
      id: 1,
      solicitante: 'João Silva',
      setor: 'Financeiro',
      titulo: 'Computador não liga',
      descricao: 'O computador do setor financeiro não está ligando desde ontem.',
      prioridade: 'Alta',
      dataAbertura: '2026-04-30',
      tecnico: 'Carlos Técnico',
      status: 'Aberto',
      observacao: ''
    },
    {
      id: 2,
      solicitante: 'Maria Souza',
      setor: 'RH',
      titulo: 'Impressora sem papel',
      descricao: 'A impressora do RH está apresentando erro de papel.',
      prioridade: 'Média',
      dataAbertura: '2026-05-01',
      tecnico: 'Ana Técnica',
      status: 'Em atendimento',
      observacao: 'Verificado — aguardando peça.'
    }
  ];

  /** Array de técnicos responsáveis */
  tecnicos: any[] = [
    {
      id: 1,
      nome: 'Carlos Técnico',
      especialidade: 'Hardware',
      contato: 'carlos@email.com',
      situacao: 'Ativo'
    },
    {
      id: 2,
      nome: 'Ana Técnica',
      especialidade: 'Impressora',
      contato: 'ana@email.com',
      situacao: 'Ativa'
    }
  ];

  // ─── Contadores de ID ───────────────────────────────────────────────────────
  private proximoIdChamado = 3;
  private proximoIdTecnico = 3;

  constructor() { }

  // ══════════════════════════════════════════════════════════════════════════
  // MÉTODOS DE CHAMADOS
  // ══════════════════════════════════════════════════════════════════════════

  /** Retorna todos os chamados cadastrados */
  listarChamados(): any[] {
    return this.chamados;
  }

  /** Cadastra um novo chamado, atribuindo ID automático */
  adicionarChamado(chamado: any): void {
    chamado.id = this.proximoIdChamado++;
    this.chamados.push(chamado);
  }

  /** Retorna um chamado pelo seu ID */
  buscarChamadoPorId(id: number): any {
    return this.chamados.find(c => c.id === id);
  }

  /** Remove um chamado pelo ID */
  excluirChamado(id: number): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  /** Atualiza o status e a observação de um chamado existente */
  atualizarStatus(id: number, status: string, observacao: string): void {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // ══════════════════════════════════════════════════════════════════════════
  // MÉTODOS DE TÉCNICOS
  // ══════════════════════════════════════════════════════════════════════════

  /** Retorna todos os técnicos cadastrados */
  listarTecnicos(): any[] {
    return this.tecnicos;
  }

  /** Cadastra um novo técnico, atribuindo ID automático */
  adicionarTecnico(tecnico: any): void {
    tecnico.id = this.proximoIdTecnico++;
    this.tecnicos.push(tecnico);
  }

  /** Remove um técnico pelo ID */
  excluirTecnico(id: number): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // MÉTODOS DE RESUMO / ESTATÍSTICAS
  // ══════════════════════════════════════════════════════════════════════════

  /** Conta chamados agrupados por status */
  contagemPorStatus(): any {
    const resultado: any = {
      'Aberto': 0,
      'Em atendimento': 0,
      'Concluído': 0,
      'Cancelado': 0
    };
    this.chamados.forEach(c => {
      if (resultado[c.status] !== undefined) {
        resultado[c.status]++;
      }
    });
    return resultado;
  }

  /** Conta chamados agrupados por prioridade */
  contagemPorPrioridade(): any {
    const resultado: any = {
      'Baixa': 0,
      'Média': 0,
      'Alta': 0,
      'Urgente': 0
    };
    this.chamados.forEach(c => {
      if (resultado[c.prioridade] !== undefined) {
        resultado[c.prioridade]++;
      }
    });
    return resultado;
  }
}
