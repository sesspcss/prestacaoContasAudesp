
import { AudespDocument } from './types';
import { validarCPF, validarData, validarCodigoAjuste } from './schema';

const BASE_URL = 'https://audesp-piloto.tce.sp.gov.br';

/**
 * Função utilitária para converter qualquer erro ou resposta em uma string legível.
 */
async function parseError(response: Response): Promise<string> {
  const status = `Erro ${response.status} (${response.statusText})`;
  try {
    const text = await response.text();
    try {
      const json = JSON.parse(text);
      // O AUDESP costuma retornar erros em 'mensagem', 'message' ou 'errors'
      if (json.mensagem) return String(json.mensagem);
      if (json.message) return String(json.message);
      if (json.error) return typeof json.error === 'string' ? json.error : JSON.stringify(json.error);
      if (json.errors) return JSON.stringify(json.errors);
      return JSON.stringify(json);
    } catch {
      return text || status;
    }
  } catch {
    return status;
  }
}

/**
 * Valida estrutura do documento contra schema AUDESP v1.9
 */
function validateDocumentStructure(doc: AudespDocument): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  // Validação: Descritor obrigatório
  if (!doc.descritor) {
    errors.push("❌ Descritor é obrigatório");
  } else {
    if (doc.descritor.tipo_documento !== "Prestação de Contas de Convênio") {
      errors.push("❌ Tipo de documento deve ser 'Prestação de Contas de Convênio'");
    }
    if (!doc.descritor.municipio || doc.descritor.municipio <= 0) {
      errors.push("❌ Código do município é obrigatório e deve ser > 0");
    }
    if (!doc.descritor.entidade || doc.descritor.entidade <= 0) {
      errors.push("❌ Código da entidade é obrigatório e deve ser > 0");
    }
    if (!doc.descritor.ano || doc.descritor.ano < 2023) {
      errors.push("❌ Ano deve ser >= 2023");
    }
    if (doc.descritor.mes !== 12) {
      errors.push("❌ Mês deve ser 12 (exercício completo)");
    }
  }

  // Validação: Identificação do Ajuste
  if (!doc.identificacao_ajuste) {
    errors.push("❌ Identificação do ajuste é obrigatória");
  } else {
    if (!doc.identificacao_ajuste.codigo_ajuste) {
      errors.push("❌ Código do ajuste é obrigatório");
    } else if (!validarCodigoAjuste(doc.identificacao_ajuste.codigo_ajuste)) {
      errors.push("❌ Código do ajuste deve ter 15-19 dígitos numéricos");
    }
  }

  // Validação: Relação de Empregados
  if (doc.relacao_empregados && Array.isArray(doc.relacao_empregados)) {
    doc.relacao_empregados.forEach((emp, i) => {
      if (!emp.cpf) {
        errors.push(`❌ Empregado ${i + 1}: CPF é obrigatório`);
      } else if (!validarCPF(emp.cpf)) {
        errors.push(`❌ Empregado ${i + 1}: CPF inválido (deve ter 11 dígitos)`);
      }
      if (!emp.data_admissao) {
        errors.push(`❌ Empregado ${i + 1}: Data de admissão é obrigatória`);
      } else if (!validarData(emp.data_admissao)) {
        errors.push(`❌ Empregado ${i + 1}: Data de admissão em formato inválido (use YYYY-MM-DD)`);
      }
      if (!emp.cbo) {
        errors.push(`❌ Empregado ${i + 1}: CBO é obrigatório`);
      }
      if (emp.salario_contratual === null || emp.salario_contratual === undefined || emp.salario_contratual < 0) {
        errors.push(`❌ Empregado ${i + 1}: Salário contratual deve ser >= 0`);
      }
      if (!emp.periodos_remuneracao || emp.periodos_remuneracao.length === 0) {
        errors.push(`❌ Empregado ${i + 1}: Deve haver pelo menos um período de remuneração`);
      } else {
        emp.periodos_remuneracao.forEach((p, pi) => {
          if (!p.mes || p.mes < 1 || p.mes > 12) {
            errors.push(`❌ Empregado ${i + 1}, Período ${pi + 1}: Mês deve estar entre 1-12`);
          }
          if (p.carga_horaria !== null && p.carga_horaria !== undefined && (p.carga_horaria % 0.5 !== 0 || p.carga_horaria < 0)) {
            errors.push(`❌ Empregado ${i + 1}, Período ${pi + 1}: Carga horária deve ser múltiplo de 0.5`);
          }
        });
      }
    });
  }

  // Validação: Documentos Fiscais
  if (doc.documentos_fiscais && Array.isArray(doc.documentos_fiscais)) {
    doc.documentos_fiscais.forEach((df, i) => {
      if (!df.numero) errors.push(`❌ Doc. Fiscal ${i + 1}: Número é obrigatório`);
      if (!df.credor) errors.push(`❌ Doc. Fiscal ${i + 1}: Credor é obrigatório`);
      if (!df.descricao) errors.push(`❌ Doc. Fiscal ${i + 1}: Descrição é obrigatória`);
      if (!df.data_emissao) {
        errors.push(`❌ Doc. Fiscal ${i + 1}: Data de emissão é obrigatória`);
      } else if (!validarData(df.data_emissao)) {
        errors.push(`❌ Doc. Fiscal ${i + 1}: Data de emissão em formato inválido`);
      }
      if (df.valor_bruto === null || df.valor_bruto === undefined || df.valor_bruto < 0) {
        errors.push(`❌ Doc. Fiscal ${i + 1}: Valor bruto deve ser >= 0`);
      }
    });
  }

  // Validação: Pagamentos
  if (doc.pagamentos && Array.isArray(doc.pagamentos)) {
    doc.pagamentos.forEach((p, i) => {
      if (!p.identificacao_documento_fiscal) {
        errors.push(`❌ Pagamento ${i + 1}: Identificação do documento fiscal é obrigatória`);
      }
      if (!p.pagamento_data) {
        errors.push(`❌ Pagamento ${i + 1}: Data do pagamento é obrigatória`);
      } else if (!validarData(p.pagamento_data)) {
        errors.push(`❌ Pagamento ${i + 1}: Data do pagamento em formato inválido`);
      }
      if (p.pagamento_valor === null || p.pagamento_valor === undefined || p.pagamento_valor < 0) {
        errors.push(`❌ Pagamento ${i + 1}: Valor do pagamento deve ser >= 0`);
      }
    });
  }

  // Validação: Disponibilidades (Saldos) - schema oficial
  if (doc.disponibilidades && doc.disponibilidades.saldos) {
    doc.disponibilidades.saldos.forEach((s, i) => {
      if (s.banco === null || s.banco === undefined || s.banco === '') errors.push(`❌ Saldo Bancário ${i + 1}: Banco é obrigatório`);
      if (s.agencia === null || s.agencia === undefined || s.agencia === '') errors.push(`❌ Saldo Bancário ${i + 1}: Agência é obrigatória`);
      if (!s.conta) errors.push(`❌ Saldo Bancário ${i + 1}: Conta é obrigatória`);
      if (s.conta_tipo === null || s.conta_tipo === undefined || s.conta_tipo === '') errors.push(`❌ Saldo Bancário ${i + 1}: Tipo de conta é obrigatório`);
      if (s.saldo_bancario === null || s.saldo_bancario === undefined || s.saldo_bancario === '') errors.push(`❌ Saldo Bancário ${i + 1}: Saldo bancário é obrigatório`);
      if (s.saldo_contabil === null || s.saldo_contabil === undefined || s.saldo_contabil === '') errors.push(`❌ Saldo Bancário ${i + 1}: Saldo contábil é obrigatório`);
    });
  }

  // Validação: Relatório de Atividades
  if (doc.relatorio_atividades) {
    if (!doc.relatorio_atividades.resultados_quantitativos || doc.relatorio_atividades.resultados_quantitativos.trim().length === 0) {
      errors.push("❌ Relatório de Atividades: Resultados quantitativos é obrigatório");
    }
    if (!doc.relatorio_atividades.resultados_qualitativos || doc.relatorio_atividades.resultados_qualitativos.trim().length === 0) {
      errors.push("❌ Relatório de Atividades: Resultados qualitativos é obrigatório");
    }
  }

  // Validação: Declarações e Pareceres
  if (doc.declaracoes_pareceres) {
    const dP = doc.declaracoes_pareceres;
    if (!dP.dados_gerais_entidade_beneficiaria || !dP.dados_gerais_entidade_beneficiaria.nome_entidade) {
      errors.push("❌ Declarações: Nome da entidade beneficiária é obrigatório");
    }
    if (!dP.dados_gerais_entidade_beneficiaria || !dP.dados_gerais_entidade_beneficiaria.cnpj) {
      errors.push("❌ Declarações: CNPJ da entidade beneficiária é obrigatório");
    }
    if (!dP.parecer_conclusivo || !dP.parecer_conclusivo.conclusao) {
      errors.push("❌ Declarações: Conclusão do parecer é obrigatória");
    }
    if (!dP.parecer_conclusivo || !dP.parecer_conclusivo.justificativa) {
      errors.push("❌ Declarações: Justificativa do parecer é obrigatória");
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

export const audespService = {
  async authenticate(email: string, password: string): Promise<string> {
    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'x-authorization': `${email}:${password}`,
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = await response.json();
      const token = data.token || data.access_token || data.accessToken;
      
      if (!token) {
        throw new Error("Resposta do servidor sem token de acesso.");
      }

      return token;
    } catch (error: any) {
      if (error.name === 'TypeError') {
        throw new Error("Falha de Rede: Verifique se o servidor AUDESP está acessível ou se há bloqueio de CORS.");
      }
      throw error;
    }
  },

  async transmit(document: AudespDocument, token: string): Promise<string> {
    try {
      // Validar antes de transmitir
      const validation = validateDocumentStructure(document);
      if (!validation.valid) {
        throw new Error(`Validação falhou: ${validation.errors.join('; ')}`);
      }

      const formData = new FormData();
      const blob = new Blob([JSON.stringify(document)], { type: 'application/json' });
      formData.append('documentoJSON', blob, 'prestacao_contas_convenio.json');

      const response = await fetch(`${BASE_URL}/f5/enviar-prestacao-contas-convenio`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = await response.json();
      return data.protocolo || data.protocol || "PROTOCOLO-TX-" + new Date().getTime();
    } catch (error: any) {
      if (error.name === 'TypeError') {
        throw new Error("Erro de Transmissão: O navegador impediu a requisição (CORS) ou o servidor caiu.");
      }
      const msg = error.message || (typeof error === 'object' ? JSON.stringify(error) : String(error));
      throw new Error(msg);
    }
  },

  async query(protocolo: string, token: string): Promise<any> {
    try {
      const response = await fetch(`${BASE_URL}/f5/consulta/${encodeURIComponent(protocolo)}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(await parseError(response));
      }

      const data = await response.json();
      return data;
    } catch (error: any) {
      if (error.name === 'TypeError') {
        throw new Error("Erro de Consulta: O navegador impediu a requisição (CORS) ou o servidor caiu.");
      }
      const msg = error.message || (typeof error === 'object' ? JSON.stringify(error) : String(error));
      throw new Error(msg);
    }
  },

  validateDocument(document: AudespDocument): { valid: boolean; errors: string[] } {
    return validateDocumentStructure(document);
  }
};
