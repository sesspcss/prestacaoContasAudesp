import React, { useState, useEffect, useCallback, useRef } from 'react';
import { X as CloseIcon, Minus as MinimizeIcon } from 'lucide-react';
import { TransmitModal } from './TransmitModal';
import { ClipboardCheck, Send, AlertCircle, Terminal, Info, Users, Package, FileText, CreditCard, DollarSign, TrendingUp, Plus, Trash2, Box, Check, LogOut, Upload, Loader2, Menu, FileSearch, Eye, X, Calendar, Activity, Scale, Database, Scan, Image, Download } from 'lucide-react';
import { AudespDocument, ServidorCedido } from './types';
import { audespAuthService } from './audespAuthService';
import { audespApiService } from './audespApiService';
import { audespService } from './audespService';
import { PdfOcrReader } from './PdfOcrReader';
import FieldComponent from './FieldComponent';

// Memoized row for Documentos Fiscais
const DocFiscalRow = React.memo(function DocFiscalRow({ d, i, updItem, rmItem }) {
  const Field = FieldComponent;
  return (
    <div className="bg-white border border-[#D1D5DB] p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Documento #{i + 1}</div>
        <button onClick={() => rmItem('documentos_fiscais', i)} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
          <Trash2 className="w-3 h-3" /> Remover
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Field label="Número NF" value={d.numero} onChange={v => updItem('documentos_fiscais', i, 'numero', v)} required />
        <Field label="Credor" value={d.credor} onChange={v => updItem('documentos_fiscais', i, 'credor', v)} required />
        <Field label="Data Emissão" type="date" value={d.data_emissao} onChange={v => updItem('documentos_fiscais', i, 'data_emissao', v)} required />
      </div>
      <div className="mb-4">
        <Field label="Descrição" value={d.descricao} onChange={v => updItem('documentos_fiscais', i, 'descricao', v)} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Field label="Valor Bruto R$" type="number" value={d.valor_bruto} onChange={v => updItem('documentos_fiscais', i, 'valor_bruto', v)} required />
        <Field label="Estado" value={d.estado_emissor} onChange={v => updItem('documentos_fiscais', i, 'estado_emissor', v)} />
      </div>
    </div>
  );
});

// Memoized row for Pagamentos
const PagamentoRow = React.memo(function PagamentoRow({ p, i, updItem, rmItem }) {
  const Field = FieldComponent;
  return (
    <div className="bg-white border border-[#D1D5DB] p-5">
      <div className="flex justify-between items-center mb-4">
        <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Pagamento #{i + 1}</div>
        <button onClick={() => rmItem('pagamentos', i)} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold flex items-center gap-1">
          <Trash2 className="w-3 h-3" /> Remover
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <Field label="Ref. Doc Fiscal" value={p.identificacao_documento_fiscal} onChange={v => updItem('pagamentos', i, 'identificacao_documento_fiscal', v)} required />
        <Field label="Data Pagamento" type="date" value={p.pagamento_data} onChange={v => updItem('pagamentos', i, 'pagamento_data', v)} required />
        <Field label="Valor R$" type="number" value={p.pagamento_valor} onChange={v => updItem('pagamentos', i, 'pagamento_valor', v)} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Fonte" type="select" options={[
          {v: 'MUNICIPAL', l: 'Municipal'},
          {v: 'ESTADUAL', l: 'Estadual'},
          {v: 'FEDERAL', l: 'Federal'},
          {v: 'PROPRIO', l: 'Próprio'}
        ]} value={p.fonte_recurso_tipo} onChange={v => updItem('pagamentos', i, 'fonte_recurso_tipo', v)} required />
        <Field label="Meio" type="select" options={[
          {v: 'TRANSFERENCIA', l: 'Transferência'},
          {v: 'CHEQUE', l: 'Cheque'},
          {v: 'DEBITO', l: 'Débito'},
          {v: 'DINHEIRO', l: 'Dinheiro'}
        ]} value={p.meio_pagamento_tipo} onChange={v => updItem('pagamentos', i, 'meio_pagamento_tipo', v)} required />
      </div>
    </div>
  );
});

const INITIAL_DOCUMENT: AudespDocument = {
  descritor: { tipo_documento: "Prestação de Contas de Convênio", municipio: null, entidade: null, ano: 2024, mes: 12 },
  identificacao_ajuste: { codigo_ajuste: "", retificacao: false },
  relacao_empregados: [],
  relacao_bens: { relacao_bens_moveis_adquiridos: [], relacao_bens_moveis_cedidos: [], relacao_bens_moveis_baixados_devolvidos: [], relacao_bens_imoveis_adquiridos: [], relacao_bens_imoveis_cedidos: [], relacao_bens_imoveis_baixados_devolvidos: [] },
  contratos: [],
  documentos_fiscais: [],
  pagamentos: [],
  disponibilidades: { saldos: [], saldo_fundo_fixo: null },
  receitas: { repasses_recebidos: [], outras_receitas: [], recursos_proprios: [] },
  ajustes_saldo: { retificacao_repasses: [], inclusao_repasses: [], retificacao_pagamentos: [], inclusao_pagamentos: [] },
  servidores_cedidos: [],
  descontos: [], devolucoes: [], glosas: [],
  empenhos: [], repasses: [],
  relatorio_atividades: { programas: [], metas: [], periodicidades: [], resultados_quantitativos: "", resultados_qualitativos: "", justificativas: "" },
  declaracoes_pareceres: { 
    dados_gerais_entidade_beneficiaria: { nome_entidade: '', cnpj: '', endereco: '' }, 
    responsaveis_membros_orgao_concessor: [], 
    declaracoes: [], 
    relatorio_governamental_analise_execucao: {}, 
    demonstracoes_contabeis: [], 
    publicacoes_parecer_ata: [], 
    prestacao_contas_entidade_beneficiaria: {}, 
    parecer_conclusivo: { conclusao: '', justificativa: '' }, 
    transparencia: { possui_site: false, url: '', data_publicacao: '' } 
  }
};

const TABS = [
  { id: 1, name: '1. IDENTIFICAÇÃO', icon: Info },
  { id: 2, name: '2. AJUSTE', icon: ClipboardCheck },
  { id: 3, name: '3. EMPREGADOS', icon: Users },
  { id: 4, name: '4. BENS', icon: Package },
  { id: 5, name: '5. CONTRATOS', icon: FileText },
  { id: 6, name: '6. DOCUMENTOS', icon: ClipboardCheck },
  { id: 7, name: '7. PAGAMENTOS', icon: CreditCard },
  { id: 8, name: '8. SALDOS', icon: DollarSign },
  { id: 9, name: '9. RECEITAS', icon: TrendingUp },
  { id: 10, name: '10. AJUSTES', icon: Database },
  { id: 11, name: '11. CEDIDOS', icon: Users },
  { id: 12, name: '12. GLOSAS', icon: AlertCircle },
  { id: 13, name: '13. EMPENHOS', icon: Box },
  { id: 14, name: '14. ATIVIDADES', icon: Activity },
  { id: 15, name: '15. PARECERES', icon: Scale },
];

interface LogEntry { timestamp: string; message: string; type: 'info' | 'error' | 'success'; }

const App: React.FC = () => {
  // Estado do modal de transmissão
  const [transmitModal, setTransmitModal] = useState({
    open: false,
    status: 'idle', // idle | validating | sending | success | error
    validationErrors: [],
    apiError: '',
    protocolo: ''
  });
  // Render content for each tab
  function renderTabContent() {
      switch (activeTab) {
        case 1:
          // Descritor
          return (
            <div className="p-6">
              <div className="bg-white rounded border border-[#D1D5DB] p-5">
                <h3 className="text-sm font-bold text-[#111111] mb-4">Identificação do Documento</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FieldComponent label="Tipo Documento" value={doc.descritor.tipo_documento} onChange={() => {}} disabled />
                  <FieldComponent label="Município" type="number" value={doc.descritor.municipio ?? ''} onChange={v => onChange('descritor.municipio', v)} required />
                  <FieldComponent label="Entidade" type="number" value={doc.descritor.entidade ?? ''} onChange={v => onChange('descritor.entidade', v)} required />
                  <FieldComponent label="Ano" type="number" value={doc.descritor.ano} onChange={v => onChange('descritor.ano', v)} required />
                  <FieldComponent label="Mês" type="number" value={doc.descritor.mes} onChange={v => onChange('descritor.mes', v)} required />
                </div>
              </div>
            </div>
          );
        case 2:
          // Identificação do Ajuste
          return (
            <div className="p-6">
              <div className="bg-white rounded border border-[#D1D5DB] p-5">
                <h3 className="text-sm font-bold text-[#111111] mb-4">Dados do Ajuste</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FieldComponent label="Código Ajuste" value={doc.identificacao_ajuste.codigo_ajuste} onChange={v => onChange('identificacao_ajuste.codigo_ajuste', v)} required />
                  <div className="flex items-end">
                    <label className="flex items-center gap-2 cursor-pointer text-sm">
                      <input type="checkbox" checked={doc.identificacao_ajuste.retificacao} onChange={v => onChange('identificacao_ajuste.retificacao', v.target.checked)} className="w-4 h-4 accent-[#0066cc]" />
                      <span className="font-bold text-[12px] text-[#111111]">É Retificação?</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          );
        case 3:
          // Relação de Empregados
          return (
            <div className="p-6 space-y-3">
              {doc.relacao_empregados.map((emp, i) => (
                <div key={i} className="border border-[#D1D5DB] rounded p-5 bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Empregado #{i + 1}</div>
                    <button onClick={() => onChange('relacao_empregados', doc.relacao_empregados.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                  </div>
                  
                  {/* Dados Básicos */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <FieldComponent label="CPF" value={emp.cpf} onChange={v => onChange(`relacao_empregados.${i}.cpf`, v)} required />
                    <FieldComponent label="CBO" value={emp.cbo} onChange={v => onChange(`relacao_empregados.${i}.cbo`, v)} required />
                    <FieldComponent label="CNS" value={emp.cns || ''} onChange={v => onChange(`relacao_empregados.${i}.cns`, v)} />
                  </div>

                  {/* Datas e Salário */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <FieldComponent label="Data Admissão" type="date" value={emp.data_admissao} onChange={v => onChange(`relacao_empregados.${i}.data_admissao`, v)} required />
                    <FieldComponent label="Data Demissão" type="date" value={emp.data_demissao || ''} onChange={v => onChange(`relacao_empregados.${i}.data_demissao`, v)} />
                    <FieldComponent label="Salário Contratual R$" type="number" value={emp.salario_contratual} onChange={v => onChange(`relacao_empregados.${i}.salario_contratual`, v)} required />
                  </div>

                  {/* Períodos de Remuneração */}
                  <div className="border-t border-[#D1D5DB] pt-4 mt-4">
                    <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Períodos de Remuneração</div>
                    <div className="space-y-2">
                      {(emp.periodos_remuneracao || []).map((pr, j) => (
                        <div key={j} className="grid grid-cols-1 md:grid-cols-4 gap-4 pb-3 border-b border-[#f0f4f8] last:border-b-0">
                          <FieldComponent label="Mês" type="number" value={pr.mes} onChange={v => onChange(`relacao_empregados.${i}.periodos_remuneracao.${j}.mes`, v)} required />
                          <FieldComponent label="Carga Horária" type="number" value={pr.carga_horaria} onChange={v => onChange(`relacao_empregados.${i}.periodos_remuneracao.${j}.carga_horaria`, v)} required />
                          <FieldComponent label="Remuneração Bruta R$" type="number" value={pr.remuneracao_bruta} onChange={v => onChange(`relacao_empregados.${i}.periodos_remuneracao.${j}.remuneracao_bruta`, v)} required />
                          <div className="flex items-end">
                            <button onClick={() => onChange(`relacao_empregados.${i}.periodos_remuneracao`, emp.periodos_remuneracao.filter((_, k) => k !== j))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => { const arr = [...emp.periodos_remuneracao, { mes: '', carga_horaria: '', remuneracao_bruta: '' }]; onChange(`relacao_empregados.${i}.periodos_remuneracao`, arr); }}><Plus className="w-3 h-3" /> Período</button>
                  </div>
                </div>
              ))}
              <button className="mt-2 flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('relacao_empregados', [...doc.relacao_empregados, { cpf: '', data_admissao: '', cbo: '', salario_contratual: 0, periodos_remuneracao: [] }])}><Plus className="w-4 h-4" /> Adicionar Empregado</button>
            </div>
          );
        case 4:
          // Relação de Bens (6 sub-abas)
          const subBens = [
            { key: 'relacao_bens_moveis_adquiridos', label: 'Bens Móveis Adquiridos' },
            { key: 'relacao_bens_moveis_cedidos', label: 'Bens Móveis Cedidos' },
            { key: 'relacao_bens_moveis_baixados_devolvidos', label: 'Bens Móveis Baixados/Devolvidos' },
            { key: 'relacao_bens_imoveis_adquiridos', label: 'Bens Imóveis Adquiridos' },
            { key: 'relacao_bens_imoveis_cedidos', label: 'Bens Imóveis Cedidos' },
            { key: 'relacao_bens_imoveis_baixados_devolvidos', label: 'Bens Imóveis Baixados/Devolvidos' },
          ];
          return (
            <div className="p-6">
              <div className="flex gap-1 mb-4 flex-wrap">
                {subBens.map((sb, idx) => (
                  <button
                    key={sb.key}
                    className={`px-3 py-2 rounded text-xs font-bold border transition-all ${subTab === idx ? 'bg-[#C62828] text-white border-[#C62828]' : 'bg-white text-[#C62828] border-[#D1D5DB] hover:border-[#C62828]'}`}
                    onClick={() => setSubTab(idx)}
                    type="button"
                  >
                    {sb.label}
                  </button>
                ))}
              </div>
              <div>
                {(() => {
                  const sb = subBens[subTab] || subBens[0];
                  const arr = doc.relacao_bens[sb.key] || [];
                  return (
                    <div className="space-y-2">
                      {arr.map((item, i) => (
                        <div key={i} className="border border-[#D1D5DB] p-4 rounded bg-white">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`relacao_bens.${sb.key}.${i}.descricao`, v)} required />
                            <div className="flex gap-2 items-start">
                              <div className="flex-1">
                                <FieldComponent label="Quantidade" type="number" value={item.quantidade || ''} onChange={v => onChange(`relacao_bens.${sb.key}.${i}.quantidade`, v)} />
                              </div>
                              <button onClick={() => onChange(`relacao_bens.${sb.key}`, arr.filter((_, j) => j !== i))} className="mt-7 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                            </div>
                          </div>
                        </div>
                      ))}
                      <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(`relacao_bens.${sb.key}`, [...arr, {}])}><Plus className="w-3 h-3" /> Adicionar Bem</button>
                    </div>
                  );
                })()}
              </div>
            </div>
          );
        case 5:
          // Contratos
          const documentoTipoOptions = [
            { v: 'CNPJ', l: 'CNPJ' },
            { v: 'CPF', l: 'CPF' },
            { v: 'OUTRO', l: 'Outro' }
          ];
          const vigenciaTipoOptions = [
            { v: 'PRE_ESTABELECIDA', l: 'Pré-estabelecida' },
            { v: 'INDETERMINADA', l: 'Indeterminada' }
          ];
          const naturezaContratacaoOptions = [
            { v: 'OBRAS', l: 'Obras' },
            { v: 'SERVICOS', l: 'Serviços' },
            { v: 'COMPRAS', l: 'Compras' },
            { v: 'OUTRO', l: 'Outro' }
          ];
          const valorTipoOptions = [
            { v: 'GLOBAL', l: 'Global' },
            { v: 'ESTIMADO', l: 'Estimado' }
          ];
          const criterioSelecaoOptions = [
            { v: 'MENOR_PRECO', l: 'Menor Preço' },
            { v: 'MAIOR_LANCE', l: 'Maior Lance' },
            { v: 'OUTRO', l: 'Outro' }
          ];
          return (
            <div className="p-6 space-y-4">
              {(doc.contratos || []).map((contrato, i) => {
                const credor = contrato.credor || {};
                const naturezaArr = contrato.natureza_contratacao || [];
                return (
                  <div key={i} className="border border-[#D1D5DB] p-5 rounded bg-white">
                    <div className="flex justify-between items-center mb-4">
                      <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Contrato #{i + 1}</div>
                      <button onClick={() => onChange('contratos', doc.contratos.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                    </div>

                    {/* Informações Básicas */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                      <FieldComponent label="Número" value={contrato.numero || ''} onChange={v => onChange(`contratos.${i}.numero`, v)} required />
                      <FieldComponent label="Data Assinatura" type="date" value={contrato.data_assinatura || ''} onChange={v => onChange(`contratos.${i}.data_assinatura`, v)} required />
                      <FieldComponent label="Objeto" value={contrato.objeto || ''} onChange={v => onChange(`contratos.${i}.objeto`, v)} required />
                    </div>

                    {/* Credor */}
                    <div className="border-t border-[#D1D5DB] pt-4 mb-4">
                      <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Credor</div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FieldComponent label="Tipo Documento" type="select" options={documentoTipoOptions} value={credor.documento_tipo || ''} onChange={v => onChange(`contratos.${i}.credor.documento_tipo`, v)} required />
                        <FieldComponent label="Número Documento" value={credor.documento_numero || ''} onChange={v => onChange(`contratos.${i}.credor.documento_numero`, v)} required />
                        <FieldComponent label="Nome" value={credor.nome || ''} onChange={v => onChange(`contratos.${i}.credor.nome`, v)} />
                      </div>
                    </div>

                    {/* Vigência */}
                    <div className="border-t border-[#D1D5DB] pt-4 mb-4">
                      <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Vigência</div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <FieldComponent label="Tipo de Vigência" type="select" options={vigenciaTipoOptions} value={contrato.vigencia_tipo || ''} onChange={v => onChange(`contratos.${i}.vigencia_tipo`, v)} required />
                        <FieldComponent label="Data Inicial" type="date" value={contrato.vigencia_data_inicial || ''} onChange={v => onChange(`contratos.${i}.vigencia_data_inicial`, v)} required />
                        {contrato.vigencia_tipo === 'PRE_ESTABELECIDA' && (
                          <FieldComponent label="Data Final" type="date" value={contrato.vigencia_data_final || ''} onChange={v => onChange(`contratos.${i}.vigencia_data_final`, v)} required />
                        )}
                      </div>
                    </div>

                    {/* Natureza e Valores */}
                    <div className="border-t border-[#D1D5DB] pt-4 mb-4">
                      <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Natureza e Valores</div>
                      <FieldComponent
                        label="Natureza da Contratação"
                        type="multiselect"
                        options={naturezaContratacaoOptions}
                        value={naturezaArr}
                        onChange={v => onChange(`contratos.${i}.natureza_contratacao`, v)}
                        required
                      />
                      {naturezaArr.includes('OUTRO') && (
                        <div className="mt-4">
                          <FieldComponent label="Natureza da Contratação (Outro)" value={contrato.natureza_contratacao_outro || ''} onChange={v => onChange(`contratos.${i}.natureza_contratacao_outro`, v)} required />
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                        <FieldComponent label="Valor Montante" type="number" value={contrato.valor_montante || ''} onChange={v => onChange(`contratos.${i}.valor_montante`, v)} required />
                        <FieldComponent label="Tipo de Valor" type="select" options={valorTipoOptions} value={contrato.valor_tipo || ''} onChange={v => onChange(`contratos.${i}.valor_tipo`, v)} required />
                        {naturezaArr.includes('COMPRAS') && (
                          <FieldComponent label="Artigo Reg. Compras" value={contrato.artigo_regulamento_compras || ''} onChange={v => onChange(`contratos.${i}.artigo_regulamento_compras`, v)} required />
                        )}
                      </div>
                    </div>

                    {/* Critério de Seleção */}
                    <div className="border-t border-[#D1D5DB] pt-4">
                      <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Critério de Seleção</div>
                      <FieldComponent
                        label="Critério de Seleção"
                        type="select"
                        options={criterioSelecaoOptions}
                        value={contrato.criterio_selecao || ''}
                        onChange={v => onChange(`contratos.${i}.criterio_selecao`, v)}
                        required
                      />
                      {contrato.criterio_selecao === 'OUTRO' && (
                        <div className="mt-4">
                          <FieldComponent label="Critério de Seleção (Outro)" value={contrato.criterio_selecao_outro || ''} onChange={v => onChange(`contratos.${i}.criterio_selecao_outro`, v)} required />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <button className="mt-2 flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('contratos', [...doc.contratos, {}])}><Plus className="w-4 h-4" /> Adicionar Contrato</button>
            </div>
          );
        case 6:
          // Documentos Fiscais
          const categoriaDespesasOptions = [
            { v: 'CORRENTES', l: 'Correntes' },
            { v: 'CAPITAIS', l: 'Capitais' }
          ];
          const rateioProvenienteOptions = [
            { v: 'NAO', l: 'Não' },
            { v: 'SIM', l: 'Sim' }
          ];
          return (
            <div className="p-6 space-y-3">
              {doc.documentos_fiscais.map((d, i) => (
                <div key={i} className="border border-[#D1D5DB] p-5 rounded bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Documento Fiscal #{i + 1}</div>
                    <button onClick={() => onChange('documentos_fiscais', doc.documentos_fiscais.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                  </div>
                  
                  {/* Identificação */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <FieldComponent label="Número" value={d.numero || ''} onChange={v => onChange(`documentos_fiscais.${i}.numero`, v)} required />
                    <FieldComponent label="Credor" value={d.credor || ''} onChange={v => onChange(`documentos_fiscais.${i}.credor`, v)} required />
                    <FieldComponent label="Data Emissão" type="date" value={d.data_emissao || ''} onChange={v => onChange(`documentos_fiscais.${i}.data_emissao`, v)} required />
                  </div>

                  {/* Descrição */}
                  <div className="mb-4">
                    <FieldComponent label="Descrição" value={d.descricao || ''} onChange={v => onChange(`documentos_fiscais.${i}.descricao`, v)} required />
                  </div>

                  {/* Valores e Categorias */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <FieldComponent label="Valor Bruto R$" type="number" value={d.valor_bruto || ''} onChange={v => onChange(`documentos_fiscais.${i}.valor_bruto`, v)} required />
                    <FieldComponent label="Valor Encargos R$" type="number" value={d.valor_encargos || ''} onChange={v => onChange(`documentos_fiscais.${i}.valor_encargos`, v)} required />
                    <FieldComponent label="Estado Emissor" value={d.estado_emissor || ''} onChange={v => onChange(`documentos_fiscais.${i}.estado_emissor`, v)} required />
                  </div>

                  {/* Classificação e Rateio */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <FieldComponent label="Categoria Despesas" type="select" options={categoriaDespesasOptions} value={d.categoria_despesas_tipo || ''} onChange={v => onChange(`documentos_fiscais.${i}.categoria_despesas_tipo`, v)} required />
                    <FieldComponent label="Rateio Proveniente" type="select" options={rateioProvenienteOptions} value={d.rateio_proveniente_tipo || ''} onChange={v => onChange(`documentos_fiscais.${i}.rateio_proveniente_tipo`, v)} required />
                  </div>

                  {/* Opcionais */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FieldComponent label="Identificação Contrato" value={d.identificacao_contrato || ''} onChange={v => onChange(`documentos_fiscais.${i}.identificacao_contrato`, v)} />
                    {d.rateio_proveniente_tipo === 'SIM' && (
                      <FieldComponent label="Rateio Percentual (%)" type="number" value={d.rateio_percentual || ''} onChange={v => onChange(`documentos_fiscais.${i}.rateio_percentual`, v)} required />
                    )}
                  </div>
                </div>
              ))}
              <button className="mt-2 flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('documentos_fiscais', [...doc.documentos_fiscais, {}])}><Plus className="w-4 h-4" /> Adicionar Documento Fiscal</button>
            </div>
          );
        case 7:
          // Pagamentos
          const fonteRecursoOptions = [
            { v: 'MUNICIPAL', l: 'Municipal' },
            { v: 'ESTADUAL', l: 'Estadual' },
            { v: 'FEDERAL', l: 'Federal' },
            { v: 'PROPRIO', l: 'Próprio' }
          ];
          const meioPagamentoOptions = [
            { v: 'TRANSFERENCIA', l: 'Transferência' },
            { v: 'CHEQUE', l: 'Cheque' },
            { v: 'DEBITO', l: 'Débito' },
            { v: 'DINHEIRO', l: 'Dinheiro' }
          ];
          return (
            <div className="p-6 space-y-3">
              {doc.pagamentos.map((p, i) => (
                <div key={i} className="border border-[#D1D5DB] p-5 rounded bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Pagamento #{i + 1}</div>
                    <button onClick={() => onChange('pagamentos', doc.pagamentos.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                  </div>

                  {/* Dados Principais */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <FieldComponent label="Ref. Doc Fiscal" value={p.identificacao_documento_fiscal || ''} onChange={v => onChange(`pagamentos.${i}.identificacao_documento_fiscal`, v)} required />
                    <FieldComponent label="Data Pagamento" type="date" value={p.pagamento_data || ''} onChange={v => onChange(`pagamentos.${i}.pagamento_data`, v)} required />
                    <FieldComponent label="Valor R$" type="number" value={p.pagamento_valor || ''} onChange={v => onChange(`pagamentos.${i}.pagamento_valor`, v)} required />
                  </div>

                  {/* Classificação */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <FieldComponent label="Fonte Recurso" type="select" options={fonteRecursoOptions} value={p.fonte_recurso_tipo || ''} onChange={v => onChange(`pagamentos.${i}.fonte_recurso_tipo`, v)} required />
                    <FieldComponent label="Meio Pagamento" type="select" options={meioPagamentoOptions} value={p.meio_pagamento_tipo || ''} onChange={v => onChange(`pagamentos.${i}.meio_pagamento_tipo`, v)} required />
                  </div>

                  {/* Detalhes Bancários (Opcionais) */}
                  <div className="border-t border-[#D1D5DB] pt-4">
                    <div className="text-xs font-bold text-[#111111] mb-3">Detalhes Bancários (Opcional)</div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <FieldComponent label="Banco" value={p.banco || ''} onChange={v => onChange(`pagamentos.${i}.banco`, v)} />
                      <FieldComponent label="Agência" value={p.agencia || ''} onChange={v => onChange(`pagamentos.${i}.agencia`, v)} />
                      <FieldComponent label="Conta" value={p.conta_corrente || ''} onChange={v => onChange(`pagamentos.${i}.conta_corrente`, v)} />
                      <FieldComponent label="Transação" value={p.numero_transacao || ''} onChange={v => onChange(`pagamentos.${i}.numero_transacao`, v)} />
                    </div>
                  </div>
                </div>
              ))}
              <button className="mt-2 flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('pagamentos', [...doc.pagamentos, {}])}><Plus className="w-4 h-4" /> Adicionar Pagamento</button>
            </div>
          );
        case 8:
          // Disponibilidades (schema oficial)
          return (
            <div className="p-6 space-y-4">
              {/* Saldos Bancários */}
              <div>
                <h3 className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3 border-l-4 border-[#C62828] pl-3">Saldos Bancários</h3>
                <div className="space-y-3">
                  {(doc.disponibilidades.saldos || []).map((saldo, i) => (
                    <div key={i} className="border border-[#D1D5DB] p-5 rounded bg-white">
                      <div className="flex justify-between items-center mb-4">
                        <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Saldo #{i + 1}</div>
                        <button onClick={() => onChange('disponibilidades.saldos', doc.disponibilidades.saldos.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                        <FieldComponent label="Banco (código)" type="number" value={saldo.banco ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.banco`, v)} required />
                        <FieldComponent label="Agência" type="number" value={saldo.agencia ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.agencia`, v)} required />
                        <FieldComponent label="Conta" value={saldo.conta ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.conta`, v)} required />
                        <FieldComponent label="Tipo Conta" type="number" value={saldo.conta_tipo ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.conta_tipo`, v)} required />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldComponent label="Saldo Bancário R$" type="number" value={saldo.saldo_bancario ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.saldo_bancario`, v)} required min={0} />
                        <FieldComponent label="Saldo Contábil R$" type="number" value={saldo.saldo_contabil ?? ''} onChange={v => onChange(`disponibilidades.saldos.${i}.saldo_contabil`, v)} required min={0} />
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('disponibilidades.saldos', [...doc.disponibilidades.saldos, { banco: '', agencia: '', conta: '', conta_tipo: '', saldo_bancario: '', saldo_contabil: '' }])}><Plus className="w-3 h-3" /> Saldo</button>
              </div>

              {/* Saldo Fundo Fixo */}
              <div className="border-t border-[#D1D5DB] pt-4">
                <h3 className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3 border-l-4 border-[#C62828] pl-3">Fundo Fixo</h3>
                <div className="max-w-sm">
                  <FieldComponent label="Saldo Fundo Fixo R$" type="number" value={doc.disponibilidades.saldo_fundo_fixo ?? ''} onChange={v => onChange('disponibilidades.saldo_fundo_fixo', v)} min={0} />
                </div>
              </div>
            </div>
          );
        case 9:
          // Receitas
          return (
            <div className="p-6 space-y-4">
              {/* Aplicações Financeiras */}
              <div className="bg-white rounded border border-[#D1D5DB] p-5">
                <h3 className="text-sm font-bold text-[#111111] mb-4">Aplicações Financeiras</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FieldComponent label="Municipal R$" type="number" value={doc.receitas.aplicacao_financeira_municipal || ''} onChange={v => onChange('receitas.aplicacao_financeira_municipal', v)} />
                  <FieldComponent label="Estadual R$" type="number" value={doc.receitas.aplicacao_financeira_estadual || ''} onChange={v => onChange('receitas.aplicacao_financeira_estadual', v)} />
                  <FieldComponent label="Federal R$" type="number" value={doc.receitas.aplicacao_financeira_federal || ''} onChange={v => onChange('receitas.aplicacao_financeira_federal', v)} />
                </div>
              </div>

              {/* Repasses Recebidos */}
              <div>
                <h3 className="text-sm font-bold text-[#111111] mb-3">Repasses Recebidos</h3>
                <div className="space-y-2">
                  {(doc.receitas.repasses_recebidos || []).map((item, i) => (
                    <div key={i} className="border border-[#D1D5DB] p-4 rounded bg-white">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`receitas.repasses_recebidos.${i}.descricao`, v)} />
                        <div className="flex items-end">
                          <div className="flex-1">
                            <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`receitas.repasses_recebidos.${i}.valor`, v)} />
                          </div>
                          <button onClick={() => onChange('receitas.repasses_recebidos', doc.receitas.repasses_recebidos.filter((_, j) => j !== i))} className="ml-2 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('receitas.repasses_recebidos', [...doc.receitas.repasses_recebidos, {}])}><Plus className="w-3 h-3" /> Repasse</button>
              </div>

              {/* Outras Receitas */}
              <div>
                <h3 className="text-sm font-bold text-[#111111] mb-3">Outras Receitas</h3>
                <div className="space-y-2">
                  {(doc.receitas.outras_receitas || []).map((item, i) => (
                    <div key={i} className="border border-[#D1D5DB] p-4 rounded bg-white">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`receitas.outras_receitas.${i}.descricao`, v)} />
                        <div className="flex items-end">
                          <div className="flex-1">
                            <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`receitas.outras_receitas.${i}.valor`, v)} />
                          </div>
                          <button onClick={() => onChange('receitas.outras_receitas', doc.receitas.outras_receitas.filter((_, j) => j !== i))} className="ml-2 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('receitas.outras_receitas', [...doc.receitas.outras_receitas, {}])}><Plus className="w-3 h-3" /> Receita</button>
              </div>

              {/* Recursos Próprios */}
              <div>
                <h3 className="text-sm font-bold text-[#111111] mb-3">Recursos Próprios</h3>
                <div className="space-y-2">
                  {(doc.receitas.recursos_proprios || []).map((item, i) => (
                    <div key={i} className="border border-[#D1D5DB] p-4 rounded bg-white">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`receitas.recursos_proprios.${i}.descricao`, v)} />
                        <div className="flex items-end">
                          <div className="flex-1">
                            <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`receitas.recursos_proprios.${i}.valor`, v)} />
                          </div>
                          <button onClick={() => onChange('receitas.recursos_proprios', doc.receitas.recursos_proprios.filter((_, j) => j !== i))} className="ml-2 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('receitas.recursos_proprios', [...doc.receitas.recursos_proprios, {}])}><Plus className="w-3 h-3" /> Recurso</button>
              </div>
            </div>
          );
        case 10:
          // Ajustes de Saldo
          const renderAjuste = (title, items, path) => (
            <div>
              <h3 className="text-sm font-bold text-[#111111] mb-3">{title}</h3>
              <div className="space-y-2">
                {(items || []).map((item, i) => (
                  <div key={i} className="border border-[#D1D5DB] p-4 rounded bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`${path}.${i}.descricao`, v)} />
                      <div className="flex items-end">
                        <div className="flex-1">
                          <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`${path}.${i}.valor`, v)} />
                        </div>
                        <button onClick={() => onChange(path, items.filter((_, j) => j !== i))} className="ml-2 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-2 flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(path, [...items, {}])}><Plus className="w-3 h-3" /> Item</button>
            </div>
          );
          return (
            <div className="p-6 space-y-4">
              {renderAjuste('Retificação de Repasses', doc.ajustes_saldo.retificacao_repasses, 'ajustes_saldo.retificacao_repasses')}
              {renderAjuste('Inclusão de Repasses', doc.ajustes_saldo.inclusao_repasses, 'ajustes_saldo.inclusao_repasses')}
              {renderAjuste('Retificação de Pagamentos', doc.ajustes_saldo.retificacao_pagamentos, 'ajustes_saldo.retificacao_pagamentos')}
              {renderAjuste('Inclusão de Pagamentos', doc.ajustes_saldo.inclusao_pagamentos, 'ajustes_saldo.inclusao_pagamentos')}
            </div>
          );
        case 11:
          // Servidores Cedidos
          return (
            <div className="p-6 space-y-3">
              {(doc.servidores_cedidos || []).map((item, i) => (
                <div key={i} className="border border-[#D1D5DB] p-5 rounded bg-white">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3">Servidor #{i + 1}</div>
                    <button onClick={() => onChange('servidores_cedidos', doc.servidores_cedidos.filter((_, j) => j !== i))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold">Remover</button>
                  </div>
                  
                  {/* Dados Básicos */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <FieldComponent label="Nome" value={item.nome || ''} onChange={v => onChange(`servidores_cedidos.${i}.nome`, v)} required />
                    <FieldComponent label="CPF" value={item.cpf || ''} onChange={v => onChange(`servidores_cedidos.${i}.cpf`, v)} required />
                  </div>

                  {/* Cargo e Ónus */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <FieldComponent label="Cargo" value={item.cargo || ''} onChange={v => onChange(`servidores_cedidos.${i}.cargo`, v)} />
                    <FieldComponent label="Ónus Pagamento" value={item.onus_pagamento || ''} onChange={v => onChange(`servidores_cedidos.${i}.onus_pagamento`, v)} required />
                  </div>

                  {/* Períodos de Cessão */}
                  <div className="border-t border-[#D1D5DB] pt-4">
                    <div className="font-bold text-xs text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Períodos de Cessão</div>
                    <div className="space-y-2">
                      {(item.periodos_cessao || []).map((p, j) => (
                        <div key={j} className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-3 border-b border-[#f0f4f8] last:border-b-0">
                          <FieldComponent label="Início" type="date" value={p.inicio || ''} onChange={v => onChange(`servidores_cedidos.${i}.periodos_cessao.${j}.inicio`, v)} required />
                          <FieldComponent label="Fim" type="date" value={p.fim || ''} onChange={v => onChange(`servidores_cedidos.${i}.periodos_cessao.${j}.fim`, v)} />
                          <div className="flex items-end">
                            <button onClick={() => onChange(`servidores_cedidos.${i}.periodos_cessao`, item.periodos_cessao.filter((_, k) => k !== j))} className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(`servidores_cedidos.${i}.periodos_cessao`, [...(item.periodos_cessao || []), {}])}><Plus className="w-3 h-3" /> Período</button>
                  </div>
                </div>
              ))}
              <button className="mt-2 flex items-center gap-2 px-4 py-2 bg-[#C62828] text-white rounded font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange('servidores_cedidos', [...doc.servidores_cedidos, {}])}><Plus className="w-4 h-4" /> Adicionar Servidor</button>
            </div>
          );
        case 12:
          // Descontos, Devoluções e Glosas - helper to render each section
          const renderDescricaoValor = (title: string, items: any[], path: string, buttonLabel: string) => (
            <div>
              <div className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">{title}</div>
              <div className="space-y-2">
                {(items || []).map((item, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3 border-b border-[#f0f4f8] last:border-b-0">
                    <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`${path}.${i}.descricao`, v)} required />
                    <div className="flex gap-2 items-start">
                      <div className="flex-1">
                        <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`${path}.${i}.valor`, v)} required />
                      </div>
                      <button onClick={() => onChange(path, items.filter((_, j) => j !== i))} className="mt-7 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(path, [...items, {}])}><Plus className="w-3 h-3" /> {buttonLabel}</button>
            </div>
          );
          return (
            <div className="p-6 space-y-5">
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                {renderDescricaoValor('Descontos', doc.descontos, 'descontos', 'Desconto')}
              </div>
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                {renderDescricaoValor('Devoluções', doc.devolucoes, 'devolucoes', 'Devolução')}
              </div>
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                {renderDescricaoValor('Glosas', doc.glosas, 'glosas', 'Glosa')}
              </div>
            </div>
          );
        case 13:
          // Empenhos e Repasses
          const renderEmpenhoRepasse = (title: string, items: any[], path: string, buttonLabel: string) => (
            <div className="border border-[#D1D5DB] p-5 rounded bg-white">
              <div className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">{title}</div>
              <div className="space-y-2">
                {(items || []).map((item, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3 border-b border-[#f0f4f8] last:border-b-0">
                    <FieldComponent label="Descrição" value={item.descricao || ''} onChange={v => onChange(`${path}.${i}.descricao`, v)} required />
                    <div className="flex gap-2 items-start">
                      <div className="flex-1">
                        <FieldComponent label="Valor R$" type="number" value={item.valor || ''} onChange={v => onChange(`${path}.${i}.valor`, v)} required />
                      </div>
                      <button onClick={() => onChange(path, items.filter((_, j) => j !== i))} className="mt-7 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(path, [...items, {}])}><Plus className="w-3 h-3" /> {buttonLabel}</button>
            </div>
          );
          return (
            <div className="p-6 space-y-5">
              {renderEmpenhoRepasse('Empenhos', doc.empenhos, 'empenhos', 'Empenho')}
              {renderEmpenhoRepasse('Repasses', doc.repasses, 'repasses', 'Repasse')}
            </div>
          );
        case 14:
          // Relatório de Atividades
          return (
            <div className="p-6 space-y-4">
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-4 border-l-4 border-[#C62828] pl-3">Estrutura</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FieldComponent label="Programas" value={Array.isArray(doc.relatorio_atividades.programas) ? doc.relatorio_atividades.programas.filter(p => typeof p === 'string').join(', ') : ''} onChange={v => onChange('relatorio_atividades.programas', v.split(',').map(s => s.trim()).filter(s => s))} required />
                  <FieldComponent label="Metas" value={Array.isArray(doc.relatorio_atividades.metas) ? doc.relatorio_atividades.metas.filter(m => typeof m === 'string').join(', ') : ''} onChange={v => onChange('relatorio_atividades.metas', v.split(',').map(s => s.trim()).filter(s => s))} required />
                  <FieldComponent label="Periodicidades" value={Array.isArray(doc.relatorio_atividades.periodicidades) ? doc.relatorio_atividades.periodicidades.filter(p => typeof p === 'string').join(', ') : ''} onChange={v => onChange('relatorio_atividades.periodicidades', v.split(',').map(s => s.trim()).filter(s => s))} required />
                </div>
              </div>

              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-4 border-l-4 border-[#C62828] pl-3">Resultados</div>
                <div className="space-y-4">
                  <FieldComponent label="Resultados Quantitativos" value={doc.relatorio_atividades.resultados_quantitativos} onChange={v => onChange('relatorio_atividades.resultados_quantitativos', v)} required />
                  <FieldComponent label="Resultados Qualitativos" value={doc.relatorio_atividades.resultados_qualitativos} onChange={v => onChange('relatorio_atividades.resultados_qualitativos', v)} required />
                  <FieldComponent label="Justificativas" value={doc.relatorio_atividades.justificativas} onChange={v => onChange('relatorio_atividades.justificativas', v)} required />
                </div>
              </div>
            </div>
          );
        case 15:
          // Declarações e Pareceres
          const dp = doc.declaracoes_pareceres;
          const renderListSection = (title: string, items: any[], path: string, fields: string[], buttonLabel: string) => (
            <div className="border border-[#D1D5DB] p-5 rounded bg-white">
              <div className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">{title}</div>
              <div className="space-y-2">
                {(items || []).map((item, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-3 border-b border-[#f0f4f8] last:border-b-0">
                    {fields.map(field => (
                      <div key={field}>
                        <FieldComponent 
                          label={field.charAt(0).toUpperCase() + field.slice(1).replace(/_/g, ' ')} 
                          value={item[field] || ''} 
                          onChange={v => onChange(`${path}.${i}.${field}`, v)} 
                          required={field === 'descricao'}
                        />
                      </div>
                    ))}
                    <button onClick={() => onChange(path, items.filter((_, j) => j !== i))} className="mt-7 text-[#C62828] hover:bg-[#FAFAFA] px-2 py-2 rounded text-xs font-bold">Remover</button>
                  </div>
                ))}
              </div>
              <button className="mt-2 flex items-center gap-2 px-3 py-1 bg-[#C62828] text-white rounded text-xs font-bold border border-[#C62828] hover:bg-[#A01F1F] transition-all" onClick={() => onChange(path, [...items, {}])}><Plus className="w-3 h-3" /> {buttonLabel}</button>
            </div>
          );
          return (
            <div className="p-6 space-y-4">
              {/* Entidade Beneficiária */}
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-4 border-l-4 border-[#C62828] pl-3">Entidade Beneficiária</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FieldComponent label="Nome Entidade" value={dp.dados_gerais_entidade_beneficiaria?.nome_entidade || ''} onChange={v => onChange('declaracoes_pareceres.dados_gerais_entidade_beneficiaria.nome_entidade', v)} required />
                  <FieldComponent label="CNPJ" value={dp.dados_gerais_entidade_beneficiaria?.cnpj || ''} onChange={v => onChange('declaracoes_pareceres.dados_gerais_entidade_beneficiaria.cnpj', v)} required />
                  <FieldComponent label="Endereço" value={dp.dados_gerais_entidade_beneficiaria?.endereco || ''} onChange={v => onChange('declaracoes_pareceres.dados_gerais_entidade_beneficiaria.endereco', v)} />
                </div>
              </div>

              {/* Responsáveis */}
              {renderListSection('Responsáveis/Membros Órgão Concessor', dp.responsaveis_membros_orgao_concessor, 'declaracoes_pareceres.responsaveis_membros_orgao_concessor', ['nome', 'cargo'], 'Responsável')}

              {/* Declarações */}
              {renderListSection('Declarações', dp.declaracoes, 'declaracoes_pareceres.declaracoes', ['descricao'], 'Declaração')}

              {/* Relatório Governamental */}
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Relatório Governamental/Análise Execução</div>
                <FieldComponent label="Relatório" value={dp.relatorio_governamental_analise_execucao?.texto || ''} onChange={v => onChange('declaracoes_pareceres.relatorio_governamental_analise_execucao.texto', v)} required />
              </div>

              {/* Demonstrações Contábeis */}
              {renderListSection('Demonstrações Contábeis', dp.demonstracoes_contabeis, 'declaracoes_pareceres.demonstracoes_contabeis', ['descricao'], 'Demonstração')}

              {/* Publicações */}
              {renderListSection('Publicações/Parecer/Ata', dp.publicacoes_parecer_ata, 'declaracoes_pareceres.publicacoes_parecer_ata', ['descricao'], 'Publicação')}

              {/* Prestação de Contas */}
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-3 border-l-4 border-[#C62828] pl-3">Prestação de Contas Entidade Beneficiária</div>
                <FieldComponent label="Texto" value={dp.prestacao_contas_entidade_beneficiaria?.texto || ''} onChange={v => onChange('declaracoes_pareceres.prestacao_contas_entidade_beneficiaria.texto', v)} required />
              </div>

              {/* Parecer Conclusivo */}
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-4 border-l-4 border-[#C62828] pl-3">Parecer Conclusivo</div>
                <div className="space-y-4">
                  <FieldComponent label="Conclusão" value={dp.parecer_conclusivo?.conclusao || ''} onChange={v => onChange('declaracoes_pareceres.parecer_conclusivo.conclusao', v)} required />
                  <FieldComponent label="Justificativa" value={dp.parecer_conclusivo?.justificativa || ''} onChange={v => onChange('declaracoes_pareceres.parecer_conclusivo.justificativa', v)} required />
                </div>
              </div>

              {/* Transparência */}
              <div className="border border-[#D1D5DB] p-5 rounded bg-white">
                <div className="font-bold text-sm text-[#111111] mb-4 border-l-4 border-[#C62828] pl-3">Transparência</div>
                <div className="space-y-4">
                  <FieldComponent label="Possui Site?" type="checkbox" value={dp.transparencia?.possui_site || false} onChange={v => onChange('declaracoes_pareceres.transparencia.possui_site', v)} />
                  <FieldComponent label="URL" value={dp.transparencia?.url || ''} onChange={v => onChange('declaracoes_pareceres.transparencia.url', v)} />
                  <FieldComponent label="Data Publicação" type="date" value={dp.transparencia?.data_publicacao || ''} onChange={v => onChange('declaracoes_pareceres.transparencia.data_publicacao', v)} />
                </div>
              </div>
            </div>
          );
        default:
          return <div className="p-6 text-gray-500">Selecione uma aba para editar os dados.</div>;
      }
    }
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState(1);
  const [doc, setDoc] = useState<AudespDocument>(() => {
    const saved = localStorage.getItem('audesp_draft');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENT;
  });
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [subTab, setSubTab] = useState(0);
  const [debugMode, setDebugMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [logsMinimized, setLogsMinimized] = useState(false);
  const [pdfOcrReaderOpen, setPdfOcrReaderOpen] = useState(false);


  const fileJsonRef = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   localStorage.setItem('audesp_draft', JSON.stringify(doc));
  // }, [doc]);

  const addLog = (msg: string, type: 'info' | 'error' | 'success' = 'info') => {
    setLogs(p => [{ timestamp: new Date().toLocaleTimeString(), message: msg, type }, ...p].slice(0, 100));
  };

  const onChange = useCallback((path: string, val: any) => {
    setDoc(p => {
      const n = JSON.parse(JSON.stringify(p));
      const parts = path.split('.');
      let c = n;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!c[parts[i]]) c[parts[i]] = {};
        c = c[parts[i]];
      }
      c[parts[parts.length - 1]] = val;
      return n;
    });
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log('[AUDESP][LOGIN] Iniciando login para:', credentials.email);
      const data = await audespAuthService.login(credentials.email, credentials.password);
      console.log('[AUDESP][LOGIN] Resposta da API:', data);
      // Aceitar access_token, token ou qualquer campo válido
      const token = data.token || data.access_token || data.accessToken;
      if (!token) {
        console.error('[AUDESP][LOGIN] Token não retornado:', data);
        addLog('❌ API não retornou token. Veja o console (F12).', 'error');
        setLoading(false);
        return;
      }
      setToken(token);
      localStorage.setItem('audesp_token', token);
      setLogs(p => [{ timestamp: new Date().toLocaleTimeString(), message: '✅ Autenticação AUDESP OK', type: 'success' }, ...p.filter(l => l.type !== 'success')]);
      console.log('[AUDESP][LOGIN] Token salvo:', token);
    } catch (err: any) {
      console.error('[AUDESP][LOGIN] Erro na autenticação:', err);
      addLog(`❌ Falha: ${err.status ? err.status + ' - ' : ''}${err.message || err.mensagem || 'Erro desconhecido'}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Persistência do token (cache seguro)
  // Corrigir lógica de exibição da tela de login
  useEffect(() => {
    const cached = localStorage.getItem('audesp_token');
    if (cached && typeof cached === 'string' && cached.length > 10) {
      setToken(cached);
    } else {
      setToken(null);
    }
  }, []);
  useEffect(() => {
    if (token && typeof token === 'string' && token.length > 10) localStorage.setItem('audesp_token', token);
    else localStorage.removeItem('audesp_token');
  }, [token]);

  // Forçar logout se token inválido
  useEffect(() => {
    if (!token || typeof token !== 'string' || token.length < 10) setToken(null);
  }, [token]);

  if (!token || typeof token !== 'string' || token.length < 10) {
    // Forçar atualização imediata ao autenticar
    return (
      <div className="w-screen h-screen bg-white flex items-center justify-center p-4">
        <div className="bg-white rounded border border-[#D1D5DB] shadow-sm p-12 max-w-md w-full">
          <h1 className="text-4xl font-black text-[#C62828] mb-1 text-center">CGOF</h1>
          <p className="text-center text-[#333333] font-semibold mb-8 text-sm">Prestação de Contas - AUDESP</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input type="email" placeholder="E-mail" value={credentials.email} onChange={e => setCredentials({...credentials, email: e.target.value})} className="w-full border border-[#D1D5DB] p-3 rounded text-[14px] bg-white text-[#111111] placeholder-[#999999] focus:ring-2 focus:ring-[#E57373] focus:border-[#E57373] outline-none transition-all" required />
            <input type="password" placeholder="Senha" value={credentials.password} onChange={e => setCredentials({...credentials, password: e.target.value})} className="w-full border border-[#D1D5DB] p-3 rounded text-[14px] bg-white text-[#111111] placeholder-[#999999] focus:ring-2 focus:ring-[#E57373] focus:border-[#E57373] outline-none transition-all" required />
            <button type="submit" disabled={loading} className="w-full bg-[#C62828] hover:bg-[#B71C1C] text-white font-bold py-3 rounded text-[14px] transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />} Entrar
            </button>
          </form>
          {/* Exibir logs de erro de login */}
          <div className="mt-6">
            {logs.filter(l => l.type !== 'success').slice(0, 3).map((log, idx) => (
              <div key={idx} className={`text-sm mt-1 px-3 py-2 rounded ${log.type === 'error' ? 'bg-[#FAFAFA] border border-[#D1D5DB] text-[#C62828]' : 'bg-[#FAFAFA] border border-[#D1D5DB] text-[#333333]'}`}>{log.message}</div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const currentTab = TABS.find(t => t.id === activeTab);
  const Icon = currentTab?.icon || Info;

  return (
    <div className="flex h-screen bg-[#f5f7fa]">
      <aside className={`bg-white border-r border-[#D1D5DB] transition-all ${sidebarOpen ? 'w-64' : 'w-20'} shadow-none flex flex-col`}>
        <div className="p-4 border-b border-[#D1D5DB] flex items-center justify-between">
          {sidebarOpen && <h1 className="font-black text-xl text-[#C62828]">CGOF</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-[#FAFAFA] rounded text-[#333333] transition-all"><Menu className="w-5 h-5" /></button>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {TABS.map(t => {
            const TIcon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setActiveTab(t.id);
                  setSubTab(0);
                  setDoc(prev => {
                    const n = JSON.parse(JSON.stringify(prev));
                    // Para cada aba, garantir pelo menos um item nos arrays principais
                    if (t.id === 3 && (!n.relacao_empregados || n.relacao_empregados.length === 0)) n.relacao_empregados = [{ cpf: '', data_admissao: '', cbo: '', salario_contratual: 0, periodos_remuneracao: [] }];
                    if (t.id === 4 && n.relacao_bens) {
                      [
                        'relacao_bens_moveis_adquiridos',
                        'relacao_bens_moveis_cedidos',
                        'relacao_bens_moveis_baixados_devolvidos',
                        'relacao_bens_imoveis_adquiridos',
                        'relacao_bens_imoveis_cedidos',
                        'relacao_bens_imoveis_baixados_devolvidos'
                      ].forEach(k => { if (!n.relacao_bens[k] || n.relacao_bens[k].length === 0) n.relacao_bens[k] = [{}]; });
                    }
                    if (t.id === 5 && (!n.contratos || n.contratos.length === 0)) n.contratos = [{}];
                    if (t.id === 6 && (!n.documentos_fiscais || n.documentos_fiscais.length === 0)) n.documentos_fiscais = [{}];
                    if (t.id === 7 && (!n.pagamentos || n.pagamentos.length === 0)) n.pagamentos = [{}];
                    if (t.id === 8 && (!n.disponibilidades?.saldos || n.disponibilidades.saldos.length === 0)) n.disponibilidades.saldos = [{}];
                    if (t.id === 9 && n.receitas) {
                      ['repasses_recebidos','outras_receitas','recursos_proprios'].forEach(k => { if (!n.receitas[k] || n.receitas[k].length === 0) n.receitas[k] = [{}]; });
                    }
                    if (t.id === 10 && n.ajustes_saldo) {
                      ['retificacao_repasses','inclusao_repasses','retificacao_pagamentos','inclusao_pagamentos'].forEach(k => { if (!n.ajustes_saldo[k] || n.ajustes_saldo[k].length === 0) n.ajustes_saldo[k] = [{}]; });
                    }
                    if (t.id === 11 && (!n.servidores_cedidos || n.servidores_cedidos.length === 0)) n.servidores_cedidos = [{}];
                    if (t.id === 12 && (!n.glosas || n.glosas.length === 0)) n.glosas = [{}];
                    if (t.id === 13 && (!n.empenhos || n.empenhos.length === 0)) n.empenhos = [{}];
                    if (t.id === 14 && n.relatorio_atividades) {
                      ['programas','metas','periodicidades'].forEach(k => { if (!n.relatorio_atividades[k] || n.relatorio_atividades[k].length === 0) n.relatorio_atividades[k] = [{}]; });
                    }
                    if (t.id === 15 && n.declaracoes_pareceres) {
                      ['declaracoes','demonstracoes_contabeis','publicacoes_parecer_ata','responsaveis_membros_orgao_concessor'].forEach(k => { if (!n.declaracoes_pareceres[k] || n.declaracoes_pareceres[k].length === 0) n.declaracoes_pareceres[k] = [{}]; });
                    }
                    if (t.id === 15 && n.declaracoes_pareceres && (!n.declaracoes_pareceres.demonstracoes_contabeis || n.declaracoes_pareceres.demonstracoes_contabeis.length === 0)) n.declaracoes_pareceres.demonstracoes_contabeis = [{}];
                    if (t.id === 15 && n.declaracoes_pareceres && (!n.declaracoes_pareceres.publicacoes_parecer_ata || n.declaracoes_pareceres.publicacoes_parecer_ata.length === 0)) n.declaracoes_pareceres.publicacoes_parecer_ata = [{}];
                    if (t.id === 15 && n.declaracoes_pareceres && (!n.declaracoes_pareceres.declaracoes || n.declaracoes_pareceres.declaracoes.length === 0)) n.declaracoes_pareceres.declaracoes = [{}];
                    return n;
                  });
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded transition-all text-[12px] font-bold ${activeTab === t.id ? 'bg-[#C62828] text-white shadow-none border-l-4 border-[#8b1a1a]' : 'text-[#333333] hover:bg-[#FAFAFA]'}`}
              >
                <TIcon className={`w-4 h-4 shrink-0 ${activeTab === t.id ? 'text-white' : 'text-[#666666]'}`} /> {sidebarOpen && t.name}
              </button>
            );
          })}
        </nav>
        <button onClick={() => { setToken(null); localStorage.removeItem('audesp_token'); }} className="m-3 w-full flex items-center gap-2 bg-white text-[#C62828] hover:bg-[#FAFAFA] px-3 py-2 rounded text-[11px] font-bold transition-all border border-[#D1D5DB]"><LogOut className="w-4 h-4" /> {sidebarOpen && 'Sair'}</button>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="bg-white border-b border-[#D1D5DB] px-8 py-4 flex items-center justify-between shadow-none">
          <div className="flex items-center gap-3"><Icon className="w-6 h-6 text-[#C62828]" /><h2 className="text-xl font-black text-[#111111]">{currentTab?.name}</h2></div>
          <div className="flex flex-wrap items-center gap-2">
            {/* ===== GRUPO 1: Carregar, Limpar, JSON, PDF ===== */}
            {/* 1. Carregar JSON */}
            <label
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase cursor-pointer border border-[#1F2937] transition-all shadow-none justify-center"
              title="Carregar um arquivo JSON previamente exportado"
            >
              <Upload className="w-4 h-4" /> Carregar
              <input type="file" ref={fileJsonRef} className="hidden" accept=".json" onChange={e => { const f = e.target.files?.[0]; if (f) { const r = new FileReader(); r.onload = (ev) => { try { const parsed = JSON.parse(ev.target?.result as string);
                // Deep merge recursivo para respeitar a estrutura do INITIAL_DOCUMENT
                function deepMerge(target, source) {
                  if (Array.isArray(target) && Array.isArray(source)) {
                    return source.map((item, idx) =>
                      typeof item === 'object' && item !== null && typeof target[idx] === 'object' && target[idx] !== null
                        ? deepMerge(target[idx], item)
                        : item
                    );
                  } else if (typeof target === 'object' && target !== null && typeof source === 'object' && source !== null) {
                    const result = { ...target };
                    Object.keys(source).forEach(key => {
                      if (key in target) {
                        result[key] = deepMerge(target[key], source[key]);
                      } else {
                        result[key] = source[key];
                      }
                    });
                    return result;
                  }
                  return source;
                }
                let merged = deepMerge(INITIAL_DOCUMENT, parsed);
                // Arrays obrigatórios (garantia extra)
                if (!Array.isArray(merged.servidores_cedidos)) merged.servidores_cedidos = [];
                if (!Array.isArray(merged.relacao_empregados)) merged.relacao_empregados = [];
                if (!Array.isArray(merged.contratos)) merged.contratos = [];
                if (!Array.isArray(merged.documentos_fiscais)) merged.documentos_fiscais = [];
                if (!Array.isArray(merged.pagamentos)) merged.pagamentos = [];
                if (!Array.isArray(merged.descontos)) merged.descontos = [];
                if (!Array.isArray(merged.devolucoes)) merged.devolucoes = [];
                if (!Array.isArray(merged.glosas)) merged.glosas = [];
                if (!Array.isArray(merged.empenhos)) merged.empenhos = [];
                if (!Array.isArray(merged.repasses)) merged.repasses = [];
                setDoc(merged); setActiveTab(1); setSubTab(0); setShowJson(false); addLog('✅ JSON carregado com sucesso! Formulário atualizado.', 'success'); if (fileJsonRef.current) fileJsonRef.current.value = ''; } catch (err) { addLog('❌ Erro: arquivo JSON inválido ou corrupto', 'error'); if (fileJsonRef.current) fileJsonRef.current.value = ''; } }; r.readAsText(f); } }} />
            </label>

            {/* 2. Limpar Formulário */}
            <button
              onClick={() => {
                if (confirm('Tem certeza que deseja limpar o formulário? Todos os registros serão apagados.')) {
                  setDoc(JSON.parse(JSON.stringify(INITIAL_DOCUMENT)));
                  setActiveTab(1);
                  setSubTab(0);
                  setShowJson(false);
                  addLog('✅ Formulário limpo', 'success');
                }
              }}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
            >
              <Trash2 className="w-4 h-4" /> Limpar
            </button>

            {/* 3. Visualizar JSON */}
            <button
              onClick={() => setShowJson(!showJson)}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
              type="button"
            >
              <Eye className="w-4 h-4" /> JSON
            </button>

            {/* 4. Carregar PDF */}
            <button
              onClick={() => setPdfOcrReaderOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#F3F4F6] text-[#111111] rounded text-xs font-bold uppercase transition-all border border-[#1F2937] shadow-none justify-center"
              title="Carregue um PDF e selecione texto para colar nos campos"
            >
              <FileText className="w-4 h-4" />
              PDF
            </button>

            {/* ===== GRUPO 2: Validar ===== */}
            {/* 5. Validar Formulário */}
            <button
              onClick={() => {
                const validation = audespService.validateDocument(doc);
                if (validation.valid) {
                  addLog('✅ Formulário válido! Pronto para transmissão.', 'success');
                } else {
                  addLog('❌ Erros encontrados:\n' + validation.errors.join('\n'), 'error');
                }
              }}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
              title="Validar preenchimento do formulário"
            >
              <Check className="w-4 h-4" /> Validar
            </button>

            {/* ===== GRUPO 3: Transmitir (ação primária) ===== */}
            {/* 6. Transmitir AUDESP - Cores Diferentes */}
            <button
              onClick={async () => {
                setTransmitModal({ open: true, status: 'validating', validationErrors: [], apiError: '', protocolo: '' });
                try {
                  const validation = audespService.validateDocument(doc);
                  if (!validation.valid) {
                    setTransmitModal({ open: true, status: 'error', validationErrors: validation.errors, apiError: '', protocolo: '' });
                    addLog('❌ Erros de validação:\n' + validation.errors.join('\n'), 'error');
                    return;
                  }
                  setTransmitModal({ open: true, status: 'sending', validationErrors: [], apiError: '', protocolo: '' });
                  try {
                    // Corrigir data do saldo para garantir formato ISO (yyyy-mm-dd)
                    const docToSend = JSON.parse(JSON.stringify(doc));
                    if (docToSend?.disponibilidades?.saldos) {
                      docToSend.disponibilidades.saldos = docToSend.disponibilidades.saldos.map((s) => {
                        if (s.data && typeof s.data === 'string' && s.data.length === 10) {
                          // já está no formato yyyy-mm-dd
                          return s;
                        } else if (s.data instanceof Date) {
                          s.data = s.data.toISOString().slice(0, 10);
                        }
                        return s;
                      });
                    }
                    let result;
                    try {
                      result = await audespApiService.enviarPrestacaoContas(JSON.stringify(docToSend));
                    } catch (apiErr) {
                      // Se erro de token, abrir modal de login
                      if (apiErr && (apiErr.message || apiErr.mensagem || '').toLowerCase().includes('token')) {
                        setShowLoginModal(true);
                      }
                      throw apiErr;
                    }
                    setTransmitModal({ open: true, status: 'success', validationErrors: [], apiError: '', protocolo: result.protocolo || result.protocol || '---' });
                    addLog(`✅ Transmissão realizada! Protocolo: ${result.protocolo || result.protocol || '---'}`, 'success');
                    // Registro de envio (data/hora, usuário, JSON, protocolo)
                    const logData = {
                      dataHora: new Date().toISOString(),
                      usuario: credentials.email,
                      json: doc,
                      protocolo: result.protocolo
                    };
                    let history = JSON.parse(localStorage.getItem('audesp_envios') || '[]');
                    history.unshift(logData);
                    localStorage.setItem('audesp_envios', JSON.stringify(history.slice(0, 20)));
                  } catch (apiErr: any) {
                    // Tentar detalhar o erro da API
                    let apiErrorMsg = '';
                    if (apiErr && typeof apiErr === 'object') {
                      if (apiErr.status) apiErrorMsg += `[HTTP ${apiErr.status}]\n`;
                      if (apiErr.mensagem) apiErrorMsg += apiErr.mensagem + '\n';
                      if (apiErr.message) apiErrorMsg += apiErr.message + '\n';
                      if (apiErr.errors) apiErrorMsg += JSON.stringify(apiErr.errors, null, 2) + '\n';
                      if (apiErr.detail) apiErrorMsg += apiErr.detail + '\n';
                    } else {
                      apiErrorMsg = String(apiErr);
                    }
                    setTransmitModal({ open: true, status: 'error', validationErrors: [], apiError: apiErrorMsg.trim() || 'Erro ao transmitir', protocolo: '' });
                    if (apiErrorMsg.toLowerCase().includes('token')) setShowLoginModal(true);
                    addLog('❌ Erro de transmissão:\n' + apiErrorMsg.trim(), 'error');
                  }
                } catch (err: any) {
                  setTransmitModal({ open: true, status: 'error', validationErrors: [], apiError: (err && (err.mensagem || err.message || err.toString())) || 'Erro ao transmitir', protocolo: '' });
                  addLog('❌ ' + ((err && (err.mensagem || err.message)) || 'Erro ao transmitir'), 'error');
                }
              }}
              className="flex items-center gap-2 bg-[#C62828] hover:bg-[#B71C1C] text-white px-4 py-2 rounded text-xs font-bold uppercase border border-[#C62828] transition-all shadow-none justify-center"
              type="button"
            >
              <Send className="w-4 h-4" /> Transmitir
            </button>

            {/* ===== GRUPO 4: Consultar, Histórico, Exportar ===== */}
            {/* 7. Consultar Protocolo */}
            <button
              onClick={async () => {
                const protocolo = prompt('Digite o número do protocolo para consultar:');
                if (!protocolo) return;
                setLoading(true);
                try {
                  const result = await audespApiService.consultarProtocolo(protocolo);
                  addLog(`🔎 Protocolo: ${result.protocolo}\nStatus: ${result.status}\nData/Hora: ${result.dataHora || result.data_hora || ''}`, 'info');
                  // Atualizar histórico
                  let hist = JSON.parse(localStorage.getItem('audesp_consultas') || '[]');
                  hist.unshift({ protocolo, ...result, dataConsulta: new Date().toISOString() });
                  localStorage.setItem('audesp_consultas', JSON.stringify(hist.slice(0, 20)));
                } catch (err: any) {
                  addLog('❌ Consulta falhou: ' + (err.mensagem || err.message || 'Erro ao consultar'), 'error');
                } finally {
                  setLoading(false);
                }
              }}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
              type="button"
              disabled={loading}
            >
              <FileSearch className="w-4 h-4" /> Consultar
            </button>

            {/* 8. Histórico */}
            <button
              onClick={() => {
                const envios = JSON.parse(localStorage.getItem('audesp_envios') || '[]');
                if (envios.length === 0) {
                  addLog('📋 Nenhum envio registrado ainda', 'info');
                } else {
                  const msg = envios.map((e, i) => `${i + 1}. Protocolo: ${e.protocolo} - ${new Date(e.dataHora).toLocaleString()}`).join('\n');
                  addLog(`📋 Histórico de Envios:\n${msg}`, 'info');
                }
              }}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
              title="Ver histórico de transmissões"
            >
              <Activity className="w-4 h-4" /> Histórico
            </button>

            {/* 9. Exportar JSON */}
            <button
              onClick={() => {
                const dataStr = JSON.stringify(doc, null, 2);
                const dataBlob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(dataBlob);
                const link = document.createElement('a');
                link.href = url;
                link.download = `audesp_prestacao_contas_${new Date().toISOString().slice(0, 10)}.json`;
                link.click();
                URL.revokeObjectURL(url);
                addLog('✅ Formulário exportado em JSON', 'success');
              }}
              className="flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] px-4 py-2 rounded text-xs font-bold uppercase border border-[#1F2937] transition-all shadow-none justify-center"
              title="Exportar formulário como JSON"
            >
              <Download className="w-4 h-4" /> Exportar
            </button>
          </div>
        </header>
        {/* Modal de transmissão */}
        <TransmitModal
          open={transmitModal.open}
          status={transmitModal.status as any}
          validationErrors={transmitModal.validationErrors}
          apiError={transmitModal.apiError}
          protocolo={transmitModal.protocolo}
          onClose={() => setTransmitModal(m => ({ ...m, open: false, status: 'idle', validationErrors: [], apiError: '', protocolo: '' }))}
          onErrorClick={(field) => {
            // Mapeamento completo de campos para abas
            const fieldToTab: { [key: string]: number } = {
              'municipio': 1, 'municipio': 1, 'codigo do municipio': 1, 'descritores': 1, 'créditos': 1, 'débitos': 1,
              'entidade': 2, 'codigo da entidade': 2, 'razão social': 2, 'cnpj': 2, 'cep': 2, 'ajuste': 2, 'saldo anterior': 2,
              'empregado': 3, 'cpf': 3, 'nome do empregado': 3, 'data de admissão': 3, 'cbo': 3, 'período de remuneração': 3,
              'bem': 4, 'tipo de bem': 4, 'descrição do bem': 4, 'bens': 4,
              'contrato': 5, 'número do contrato': 5, 'contratante': 5, 'contratada': 5, 'valor do contrato': 5,
              'documento': 6, 'tipo de documento': 6, 'número do documento': 6, 'data de emissão': 6, 'fiscal': 6, 'emissão': 6, 'emitente': 6, 'descrição': 6, 'valor bruto': 6, 'credor': 6,
              'pagamento': 7, 'data do pagamento': 7, 'valor pago': 7, 'método de pagamento': 7,
              'saldo': 8, 'banco': 8, 'agência': 8, 'conta': 8, 'tipo de conta': 8, 'saldo bancário': 8, 'contábil': 8, 'bancário': 8,
              'receita': 9, 'tipo de receita': 9, 'valor da receita': 9, 'fonte': 9,
              'ajustes': 10, 'ajuste': 10, 'lançamento de ajuste': 10,
              'cedido': 11, 'bem cedido': 11, 'cedidos': 11,
              'glosa': 12, 'motivo da glosa': 12, 'valor glosado': 12, 'glosas': 12,
              'empenho': 13, 'número do empenho': 13, 'empenhos': 13, 'saldo do empenho': 13,
              'atividade': 14, 'atividades': 14, 'programa': 14, 'programas': 14, 'meta': 14, 'metas': 14, 'periodicidade': 14, 'periodicidades': 14, 'resultado': 14, 'resultados': 14, 'justificativa': 14, 'justificativas': 14,
              'parecer': 15, 'pareceres': 15, 'nome da entidade beneficiária': 15, 'cnpj da entidade': 15, 'conclusão do parecer': 15, 'declarações': 15,
            };
            
            const fieldLower = (field || '').toLowerCase().trim();
            let tabToGo = 1;
            
            // Busca a aba pelo campo
            for (const [key, tab] of Object.entries(fieldToTab)) {
              if (fieldLower.includes(key) || key.includes(fieldLower)) {
                tabToGo = tab;
                break;
              }
            }
            
            setActiveTab(tabToGo);
            setTransmitModal(m => ({ ...m, open: false }));
            
            // Tenta focar o campo se possível
            setTimeout(() => {
              const fieldNameKeywords = fieldLower.split(/\s+/);
              
              // Estratégia 1: Procura por label que contenha as palavras-chave
              const labels = Array.from(document.querySelectorAll('label'));
              let targetInput: HTMLElement | null = null;
              
              for (const label of labels) {
                const labelText = (label.textContent || '').toLowerCase();
                const matchCount = fieldNameKeywords.filter(kw => kw && labelText.includes(kw)).length;
                
                if (matchCount > 0) {
                  // Tenta encontrar input relacionado ao label
                  const input = label.querySelector('input,select,textarea');
                  if (input) {
                    targetInput = input as HTMLElement;
                    break;
                  }
                  // Se não encontrar input dentro do label, tenta pelo atributo htmlFor
                  if (label.htmlFor) {
                    targetInput = document.getElementById(label.htmlFor);
                    if (targetInput) break;
                  }
                }
              }
              
              // Estratégia 2: Se não encontrou, procura direto por inputs com name ou id que contenha as palavras
              if (!targetInput) {
                const inputs = Array.from(document.querySelectorAll('input,select,textarea'));
                for (const input of inputs) {
                  const name = ((input as any).name || '').toLowerCase();
                  const id = (input.id || '').toLowerCase();
                  const combined = `${name} ${id}`;
                  const matchCount = fieldNameKeywords.filter(kw => kw && combined.includes(kw)).length;
                  
                  if (matchCount > 0) {
                    targetInput = input as HTMLElement;
                    break;
                  }
                }
              }
              
              // Foca e scrolla para o campo
              if (targetInput) {
                if (typeof (targetInput as any).focus === 'function') {
                  (targetInput as any).focus();
                }
                targetInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 300);
          }}
        />
        {/* Leitor PDF com OCR */}
        <PdfOcrReader
          open={pdfOcrReaderOpen}
          onClose={() => setPdfOcrReaderOpen(false)}
        />
        {/* Painel de logs de transmissão e erros */}
        {/* Painel de logs de transmissão e erros */}
        <div className="fixed bottom-4 right-4 z-50 w-[400px] max-w-full">
          <div className={`bg-white border border-[#D1D5DB] rounded-xl shadow-lg ${logsMinimized ? 'h-12 overflow-hidden' : 'max-h-[300px] overflow-y-auto'}` }>
            <div className="flex items-center justify-between px-4 py-2 border-b border-[#D1D5DB] font-bold text-[#C62828] text-xs">
              <span>LOGS DO SISTEMA</span>
              <div className="flex gap-2">
                <button onClick={() => setLogsMinimized(m => !m)} className="text-[#C62828] hover:bg-[#FAFAFA] rounded p-1" title="Minimizar"><MinimizeIcon className="w-4 h-4" /></button>
                <button onClick={() => setLogs([])} className="text-[#C62828] hover:bg-[#FAFAFA] rounded p-1" title="Limpar logs"><CloseIcon className="w-4 h-4" /></button>
              </div>
            </div>
            {!logsMinimized && (
              <div className="p-2 space-y-1 text-xs">
                {logs.length === 0 && <div className="text-gray-400">Nenhuma mensagem ainda.</div>}
                {logs.slice(0, 10).map((log, idx) => (
                  <div key={idx} className={`px-2 py-1 rounded ${log.type === 'error' ? 'bg-red-100 text-red-700' : log.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>{log.timestamp} — {log.message}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Modal de login para token expirado */}
        {showLoginModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
            <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full relative">
              <button onClick={() => setShowLoginModal(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl"><CloseIcon className="w-6 h-6" /></button>
              <h1 className="text-3xl font-black text-[#C62828] mb-1 text-center">AUDESP</h1>
              <p className="text-center text-[#64748b] font-semibold mb-8 text-sm">Token expirado. Faça login novamente.</p>
              <form onSubmit={handleLogin} className="space-y-4">
                <input type="email" placeholder="E-mail" value={credentials.email} onChange={e => setCredentials({...credentials, email: e.target.value})} className="w-full border-2 border-[#D1D5DB] p-3 rounded focus:ring-2 focus:ring-[#E57373] outline-none text-[14px]" required />
                <input type="password" placeholder="Senha" value={credentials.password} onChange={e => setCredentials({...credentials, password: e.target.value})} className="w-full border-2 border-[#D1D5DB] p-3 rounded focus:ring-2 focus:ring-[#E57373] outline-none text-[14px]" required />
                <button type="submit" disabled={loading} className="w-full bg-[#C62828] hover:bg-[#0052a3] text-white font-bold py-3 rounded text-[14px] transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />} Entrar
                </button>
              </form>
              <div className="mt-6">
                {logs.filter(l => l.type !== 'success').slice(0, 3).map((log, idx) => (
                  <div key={idx} className={`text-sm mt-1 px-3 py-2 rounded ${log.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{log.message}</div>
                ))}
              </div>
            </div>
          </div>
        )}
        {showJson ? (
          <div className="p-6 bg-gray-50 flex-1 overflow-auto">
            <div className="bg-white rounded border border-[#D1D5DB] p-4 font-mono text-sm whitespace-pre-wrap break-words max-w-full overflow-auto max-h-full">
              {JSON.stringify(doc, null, 2)}
            </div>
          </div>
        ) : (
          renderTabContent()
        )}
      </main>
    </div>
  );
};

export default App;
