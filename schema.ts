/**
 * SCHEMA DE VALIDAÇÃO AUDESP v1.9
 * Baseia-se nas especificações do TCE-SP para Prestação de Contas de Convênios
 */

export const AUDESP_SCHEMA_V1_9 = {
  type: "object",
  required: [
    "descritor",
    "identificacao_ajuste",
    "relacao_empregados",
    "relacao_bens",
    "contratos",
    "documentos_fiscais",
    "pagamentos",
    "disponibilidades",
    "receitas",
    "ajustes_saldo",
    "servidores_cedidos",
    "descontos",
    "devolucoes",
    "glosas",
    "empenhos",
    "repasses",
    "relatorio_atividades",
    "declaracoes_pareceres"
  ],
  properties: {
    descritor: {
      type: "object",
      required: ["tipo_documento", "municipio", "entidade", "ano", "mes"],
      properties: {
        tipo_documento: {
          type: "string",
          enum: ["Prestação de Contas de Convênio"],
          description: "Campo fixo e travado"
        },
        municipio: {
          type: "number",
          description: "Código AUDESP do município"
        },
        entidade: {
          type: "number",
          description: "Código AUDESP da entidade beneficiária"
        },
        ano: {
          type: "number",
          minimum: 2023,
          description: "Exercício fiscal (≥2023)"
        },
        mes: {
          type: "number",
          enum: [12],
          description: "Mês fixo = 12 (exercício completo)"
        }
      }
    },
    identificacao_ajuste: {
      type: "object",
      required: ["codigo_ajuste", "retificacao"],
      properties: {
        codigo_ajuste: {
          type: "string",
          pattern: "^\\d{15,19}$",
          description: "15 a 19 dígitos numéricos"
        },
        retificacao: {
          type: "boolean"
        }
      }
    },
    relacao_empregados: {
      type: "array",
      items: {
        type: "object",
        required: [
          "cpf",
          "data_admissao",
          "cbo",
          "salario_contratual",
          "periodos_remuneracao"
        ],
        properties: {
          cpf: { type: "string", pattern: "^\\d{11}$" },
          data_admissao: { type: "string", format: "date" },
          data_demissao: { type: ["string", "null"], format: "date" },
          cbo: { type: "string" },
          cns: { type: ["string", "null"] },
          salario_contratual: { type: "number", minimum: 0 },
          periodos_remuneracao: {
            type: "array",
            minItems: 1,
            items: {
              type: "object",
              properties: {
                mes: { type: "number", minimum: 1, maximum: 12 },
                carga_horaria: { type: ["number", "null"], multipleOf: 0.5 },
                remuneracao_bruta: { type: ["number", "null"], minimum: 0 }
              }
            }
          }
        }
      }
    },
    relacao_bens: {
      type: "object",
      properties: {
        relacao_bens_moveis_adquiridos: { type: "array" },
        relacao_bens_moveis_cedidos: { type: "array" },
        relacao_bens_moveis_baixados_devolvidos: { type: "array" },
        relacao_bens_imoveis_adquiridos: { type: "array" },
        relacao_bens_imoveis_cedidos: { type: "array" },
        relacao_bens_imoveis_baixados_devolvidos: { type: "array" }
      }
    },
    contratos: {
      type: "array",
      items: {
        type: "object",
        required: [
          "numero",
          "credor",
          "data_assinatura",
          "vigencia_tipo",
          "vigencia_data_inicial",
          "objeto",
          "natureza_contratacao",
          "criterio_selecao",
          "valor_montante",
          "valor_tipo"
        ]
      }
    },
    documentos_fiscais: {
      type: "array",
      items: {
        type: "object",
        required: [
          "numero",
          "credor",
          "descricao",
          "data_emissao",
          "estado_emissor",
          "valor_bruto",
          "valor_encargos",
          "categoria_despesas_tipo",
          "rateio_proveniente_tipo"
        ]
      }
    },
    pagamentos: {
      type: "array",
      items: {
        type: "object",
        required: [
          "identificacao_documento_fiscal",
          "pagamento_data",
          "pagamento_valor",
          "fonte_recurso_tipo",
          "meio_pagamento_tipo"
        ]
      }
    },
    disponibilidades: {
      type: "object",
      properties: {
        saldos: {
          type: "array",
          items: {
            type: "object",
            required: ["banco", "agencia", "conta", "data_saldo", "valor"]
          }
        },
        saldo_fundo_fixo: { type: ["number", "null"], minimum: 0 }
      }
    },
    receitas: {
      type: "object",
      properties: {
        repasses_recebidos: { type: "array" },
        outras_receitas: { type: "array" },
        recursos_proprios: { type: "array" }
      }
    },
    ajustes_saldo: {
      type: "object",
      properties: {
        retificacao_repasses: { type: "array" },
        inclusao_repasses: { type: "array" },
        retificacao_pagamentos: { type: "array" },
        inclusao_pagamentos: { type: "array" }
      }
    },
    servidores_cedidos: {
      type: "array",
      items: {
        type: "object",
        properties: {
          cpf: { type: "string", pattern: "^\\d{11}$" },
          cbo: { type: "string" },
          onus_pagamento: { type: "string", enum: ["CONCESSOR", "BENEFICIARIO"] },
          salario_contratual: { type: "number", minimum: 0 },
          periodos_cessao: { type: "array" }
        }
      }
    },
    descontos: { type: "array" },
    devolucoes: { type: "array" },
    glosas: { type: "array" },
    empenhos: { type: "array" },
    repasses: { type: "array" },
    relatorio_atividades: {
      type: "object",
      properties: {
        programas: { type: "array" },
        metas: { type: "array" },
        periodicidades: { type: "array" },
        resultados_quantitativos: { type: "string" },
        resultados_qualitativos: { type: "string" },
        justificativas: { type: "string" }
      }
    },
    declaracoes_pareceres: {
      type: "object",
      properties: {
        dados_gerais_entidade_beneficiaria: { type: "object" },
        responsaveis_membros_orgao_concessor: { type: "array" },
        declaracoes: { type: "array" },
        relatorio_governamental_analise_execucao: { type: "object" },
        demonstracoes_contabeis: { type: "array" },
        publicacoes_parecer_ata: { type: "array" },
        prestacao_contas_entidade_beneficiaria: { type: "object" },
        parecer_conclusivo: { type: "object" },
        transparencia: { type: "object" }
      }
    }
  }
};

// ENUMERAÇÕES AUDESP v1.9
export const AUDESP_ENUMS = {
  DOCUMENTO_TIPO: ["CPF", "CNPJ"],
  VIGENCIA_TIPO: ["DIAS", "MESES", "ANOS", "INDETERMINADA"],
  NATUREZA_CONTRATACAO: [
    "PRESTACAO_SERVICOS",
    "FORNECIMENTO_BENS",
    "OBRA",
    "CONSULTORIA"
  ],
  CRITERIO_SELECAO: [
    "LICITACAO",
    "TOMADA_PRECO",
    "DISPENSA",
    "INEXIGIBILIDADE"
  ],
  VALOR_TIPO: ["FIXO", "ESTIMADO", "INDETERMINADO"],
  CATEGORIA_DESPESAS: [
    "PESSOAL_PERMANENTE",
    "PESSOAL_TEMPORARIO",
    "SERVICOS_TERCEIROS",
    "BENS_CONSUMO",
    "BENS_PERMANENTES",
    "TRANSFERENCIAS"
  ],
  RATEIO_TIPO: ["INTEGRAL", "PROPORCIONAL"],
  FONTE_RECURSO: ["MUNICIPAL", "ESTADUAL", "FEDERAL", "PROPRIO"],
  MEIO_PAGAMENTO: ["TRANSFERENCIA", "CHEQUE", "DEBITO", "DINHEIRO"],
  PARECER_CONCLUSAO: ["FAVORAVEL", "RESSALVAS", "CONTRARIO"],
};

// VALIDADORES CUSTOMIZADOS
export function validarCPF(cpf: string): boolean {
  return /^\d{11}$/.test(cpf);
}

export function validarCNPJ(cnpj: string): boolean {
  return /^\d{14}$/.test(cnpj);
}

export function validarData(data: string): boolean {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(data)) return false;
  const d = new Date(data);
  return d instanceof Date && !isNaN(d.getTime());
}

export function validarCodigoAjuste(codigo: string): boolean {
  return /^\d{15,19}$/.test(codigo);
}

export function validarCBO(cbo: string): boolean {
  return /^\d{6}/.test(cbo) || cbo.length >= 4;
}
