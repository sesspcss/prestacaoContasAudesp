
export interface Periodo {
  mes: number | null;
  carga_horaria: number | null;
  remuneracao_bruta: number | null;
}

export interface Empregado {
  cpf: string;
  data_admissao: string;
  data_demissao: string;
  cbo: string;
  cns: string;
  salario_contratual: number | null;
  periodos_remuneracao: Periodo[];
}

export interface ServidorCedido {
  cpf: string;
  data_admissao: string;
  data_demissao: string;
  cbo: string;
  salario_contratual: number | null;
  onus_pagamento: string;
  periodos_cessao: Periodo[];
}

export interface Credor {
  documento_tipo: string; // enum
  documento_numero: string;
  nome: string;
}

export interface Contrato {
  numero: string;
  credor: Credor;
  data_assinatura: string;
  vigencia_tipo: string; // enum
  vigencia_data_inicial: string;
  vigencia_data_final?: string;
  objeto: string;
  natureza_contratacao: string[]; // array enum
  natureza_contratacao_outro?: string;
  criterio_selecao: string; // enum
  criterio_selecao_outro?: string;
  artigo_regulamento_compras?: string;
  valor_montante: number | null;
  valor_tipo: string; // enum
}

export interface DocumentoFiscal {
  numero: string;
  credor: string;
  descricao: string;
  data_emissao: string;
  estado_emissor: string;
  valor_bruto: number | null;
  valor_encargos: number | null;
  categoria_despesas_tipo: string; // enum
  rateio_proveniente_tipo: string; // enum
  identificacao_contrato?: string;
  rateio_percentual?: number | null;
}

export interface Pagamento {
  identificacao_documento_fiscal: string;
  pagamento_data: string;
  pagamento_valor: number | null;
  fonte_recurso_tipo: string; // enum
  meio_pagamento_tipo: string; // enum
  banco?: string;
  agencia?: string;
  conta_corrente?: string;
  numero_transacao?: string;
}

export interface SaldoBancario {
  banco: string;
  agencia: string;
  conta: string;
  data_saldo: string;
  valor: number | null;
}

export interface AudespDocument {
  descritor: {
    tipo_documento: string;
    municipio: number | null;
    entidade: number | null;
    ano: number | null;
    mes: number | null;
  };
  identificacao_ajuste: {
    codigo_ajuste: string;
    retificacao: boolean;
  };
  relacao_empregados: Empregado[];
  relacao_bens: {
    relacao_bens_moveis_adquiridos: any[];
    relacao_bens_moveis_cedidos: any[];
    relacao_bens_moveis_baixados_devolvidos: any[];
    relacao_bens_imoveis_adquiridos: any[];
    relacao_bens_imoveis_cedidos: any[];
    relacao_bens_imoveis_baixados_devolvidos: any[];
  };
  contratos: Contrato[];
  documentos_fiscais: DocumentoFiscal[];
  pagamentos: Pagamento[];
  disponibilidades: {
    saldos: SaldoBancario[];
    saldo_fundo_fixo: number | null;
  };
  receitas: {
    repasses_recebidos: any[];
    outras_receitas: any[];
    recursos_proprios: any[];
  };
  ajustes_saldo: {
    retificacao_repasses: any[];
    inclusao_repasses: any[];
    retificacao_pagamentos: any[];
    inclusao_pagamentos: any[];
  };
  servidores_cedidos: ServidorCedido[];
  descontos: any[];
  devolucoes: any[];
  glosas: any[];
  empenhos: any[];
  repasses: any[];
  relatorio_atividades: {
    programas: any[];
    metas: any[];
    periodicidades: any[];
    resultados_quantitativos: string;
    resultados_qualitativos: string;
    justificativas: string;
  };
  declaracoes_pareceres: {
    dados_gerais_entidade_beneficiaria: any;
    responsaveis_membros_orgao_concessor: any[];
    declaracoes: any[];
    relatorio_governamental_analise_execucao: any;
    demonstracoes_contabeis: any[];
    publicacoes_parecer_ata: any[];
    prestacao_contas_entidade_beneficiaria: any;
    parecer_conclusivo: any;
    transparencia: any;
  };
}
