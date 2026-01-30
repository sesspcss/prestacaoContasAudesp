# 🏛️ AUDESP v1.9 - Sistema de Prestação de Contas de Convênios
## Gateway de Transmissão para TCE-SP

---

## ✅ REQUISITOS IMPLEMENTADOS

### 🔐 AUTENTICAÇÃO (API REAL)
- ✅ **Endpoint**: `POST https://audesp-piloto.tce.sp.gov.br/login`
- ✅ **Header**: `x-authorization: email:senha`
- ✅ **Retorno**: JWT Bearer Token
- ✅ **Armazenamento**: LocalStorage para sessão persistente
- ✅ **Tratamento de Erros**: Validação de resposta e fallback de campos

### 📤 TRANSMISSÃO (API REAL)
- ✅ **Endpoint**: `POST https://audesp-piloto.tce.sp.gov.br/f5/enviar-prestacao-contas-convenio`
- ✅ **Headers**: `Authorization: Bearer {token}`
- ✅ **Body**: `multipart/form-data` com campo `documentoJSON`
- ✅ **Retorno**: Protocolo de transmissão
- ✅ **Validação**: Verifica integridade antes de enviar

### 🔍 CONSULTA (API REAL)
- ✅ **Endpoint**: `GET https://audesp-piloto.tce.sp.gov.br/f5/consulta/{protocolo}`
- ✅ **Headers**: `Authorization: Bearer {token}`
- ✅ **Modal Interativo**: Consulta de protocolos anteriores
- ✅ **Exibição**: Resultado em JSON formatado

---

## 📋 ESTRUTURA DO FORMULÁRIO (SCHEMA v1.9)

### 🔹 ABA 1 — IDENTIFICAÇÃO (Descritor)
**Status**: ✅ IMPLEMENTADA
- Campo `tipo_documento`: "Prestação de Contas de Convênio" (fixo/travado)
- Campo `municipio`: código AUDESP (obrigatório, validado > 0)
- Campo `entidade`: código AUDESP (obrigatório, validado > 0)
- Campo `ano`: >= 2023 (obrigatório)
- Campo `mes`: = 12 (fixo, exercício completo)

### 🔹 ABA 2 — AJUSTE
**Status**: ✅ IMPLEMENTADA
- Campo `codigo_ajuste`: 15-19 dígitos numéricos (validado via regex)
- Campo `retificacao`: boolean (checkbox)

### 🔹 ABA 3 — RELAÇÃO DE EMPREGADOS
**Status**: ✅ IMPLEMENTADA
- Formulário dinâmico com array de empregados
- Campos obrigatórios: CPF, data_admissao, CBO, salario_contratual
- Campos opcionais: data_demissao, CNS
- **Subitem - Períodos de Remuneração**:
  - Dinâmico: adicionar/remover períodos
  - Campos: mês (1-12), carga_horaria (múltiplo de 0.5), remuneracao_bruta
  - Validações: CPF (11 dígitos), datas (YYYY-MM-DD), valores >= 0

### 🔹 ABA 4 — RELAÇÃO DE BENS
**Status**: ✅ IMPLEMENTADA (com 6 sub-abas)
- `relacao_bens_moveis_adquiridos` ✅
- `relacao_bens_moveis_cedidos` ✅
- `relacao_bens_moveis_baixados_devolvidos` ✅
- `relacao_bens_imoveis_adquiridos` ✅
- `relacao_bens_imoveis_cedidos` ✅
- `relacao_bens_imoveis_baixados_devolvidos` ✅
- Campos: descricao, valor, data, identificacao_patrimonial
- Cada sub-aba com sua própria seção

### 🔹 ABA 5 — CONTRATOS
**Status**: ✅ IMPLEMENTADA
- Campos obrigatórios: numero, data_assinatura, vigencia_tipo, objeto, valor_montante
- Credor com nested: documento_tipo, documento_numero, nome
- Natureza_contratacao: array de enums
- Criterio_selecao: enum (LICITACAO, TOMADA_PRECO, DISPENSA, INEXIGIBILIDADE)
- Campos condicionais: vigencia_data_final, natureza_contratacao_outro

### 🔹 ABA 6 — DOCUMENTOS FISCAIS
**Status**: ✅ IMPLEMENTADA
- Campos obrigatórios: numero, credor, descricao, data_emissao, estado_emissor, valor_bruto
- Categoria_despesas_tipo: enum
- Rateio_proveniente_tipo: INTEGRAL ou PROPORCIONAL
- Campos condicionais: identificacao_contrato, rateio_percentual

### 🔹 ABA 7 — PAGAMENTOS
**Status**: ✅ IMPLEMENTADA
- Campos obrigatórios: identificacao_documento_fiscal, pagamento_data, pagamento_valor, fonte_recurso_tipo, meio_pagamento_tipo
- Campos opcionais: banco, agencia, conta_corrente, numero_transacao
- Validações: datas, valores >= 0

### 🔹 ABA 8 — DISPONIBILIDADES
**Status**: ✅ IMPLEMENTADA
- Saldo_fundo_fixo: valor único do fundo (opcional)
- Array `saldos` com contas bancárias: banco, agencia, conta, data_saldo, valor
- Validação de datas (YYYY-MM-DD) e valores >= 0

### 🔹 ABA 9 — RECEITAS
**Status**: ✅ IMPLEMENTADA (3 sub-abas)
- `repasses_recebidos` ✅
- `outras_receitas` ✅
- `recursos_proprios` ✅
- Campos: data, valor, fonte/descricao

### 🔹 ABA 10 — AJUSTES DE SALDO
**Status**: ✅ IMPLEMENTADA (4 sub-abas)
- `retificacao_repasses` ✅
- `inclusao_repasses` ✅
- `retificacao_pagamentos` ✅
- `inclusao_pagamentos` ✅
- Campos: data, valor, justificativa

### 🔹 ABA 11 — SERVIDORES CEDIDOS
**Status**: ✅ IMPLEMENTADA
- Análogo à relação de empregados
- Campos adicionais: onus_pagamento (CONCESSOR/BENEFICIARIO)
- Subitem - Períodos de Cessão (similar aos períodos de remuneração)
- Validações: CPF (11 dígitos), datas, valores >= 0

### 🔹 ABA 12 — DESCONTOS, DEVOLUÇÕES E GLOSAS
**Status**: ✅ IMPLEMENTADA (3 sub-abas)
- `descontos` ✅
- `devolucoes` ✅
- `glosas` ✅
- Campos: data, valor, justificativa/fundamentação

### 🔹 ABA 13 — EMPENHOS E REPASSES
**Status**: ✅ IMPLEMENTADA (2 sub-abas)
- `empenhos` ✅
- `repasses` ✅
- Campos: numero, data, valor, objeto

### 🔹 ABA 14 — RELATÓRIO DE ATIVIDADES
**Status**: ✅ IMPLEMENTADA
- Programas (array dinâmico)
- Metas (array dinâmico)
- Periodicidades (array dinâmico)
- Resultados quantitativos (textarea obrigatório)
- Resultados qualitativos (textarea obrigatório)
- Justificativas (textarea opcional)

### 🔹 ABA 15 — DECLARAÇÕES E PARECERES
**Status**: ✅ IMPLEMENTADA (4 sub-abas)
- **Tab 0 - Entidade Beneficiária**: nome_entidade (obrigatório), cnpj (obrigatório), endereco (opcional)
- **Tab 1 - Membros do Conselho**: array dinâmico com nome, cargo, documento
- **Tab 2 - Parecer Técnico**: conclusao (enum: FAVORAVEL/RESSALVAS/CONTRARIO), justificativa
- **Tab 3 - Transparência**: possui_site (checkbox), url (condicional), data_publicacao (condicional)

---

## 🔘 BOTÕES OBRIGATÓRIOS IMPLEMENTADOS

| Botão | Status | Funcionalidade |
|-------|--------|----------------|
| 💾 **Salvar Rascunho** | ✅ | Persistência automática em LocalStorage a cada mudança |
| 👁 **Visualizar JSON** | ✅ | Toggle entre formulário e JSON com syntax highlight |
| ✅ **Validar** | ✅ | Validação contra schema v1.9 com erros detalhados |
| 📤 **Transmitir para AUDESP** | ✅ | Envio via API real com protocolo retornado |
| 🔎 **Consultar Prestação Enviada** | ✅ | Modal para consultar status de transmissão anterior |
| 🧾 **Histórico e Logs** | ✅ | Console em tempo real com timestamp, tipo e mensagem |

---

## 🔐 VALIDAÇÕES IMPLEMENTADAS

### Validação de Estrutura (Schema v1.9)
```typescript
✅ Descriptor (tipo_documento, municipio, entidade, ano, mes)
✅ Ajuste (codigo_ajuste com 15-19 dígitos, retificacao)
✅ Empregados (CPF 11 dígitos, data YYYY-MM-DD, períodos obrigatórios)
✅ Documentos Fiscais (numero, credor, data, valores)
✅ Pagamentos (ref documento, data, valor, fonte, meio)
✅ Saldos Bancários (banco, agencia, conta, data, valor)
✅ Relatório Atividades (resultados quant/quali obrigatórios)
✅ Declarações (entidade, CNPJ, parecer conclusivo)
```

### Validadores Customizados
```typescript
✅ validarCPF(cpf: string): boolean - CPF com 11 dígitos
✅ validarCNPJ(cnpj: string): boolean - CNPJ com 14 dígitos
✅ validarData(data: string): boolean - Formato YYYY-MM-DD válido
✅ validarCodigoAjuste(codigo: string): boolean - 15-19 dígitos numéricos
✅ validarCBO(cbo: string): boolean - Formato CBO
✅ Validação de enums (fonte_recurso, meio_pagamento, parecer_conclusao, etc.)
✅ Validação de ranges (mês 1-12, ano >= 2023, valores >= 0)
```

---

## 🛠️ STACK TECNOLÓGICO

```
Framework: React 19.2.4
Build: Vite 6.2.0
Language: TypeScript 5.8.2
Icons: Lucide React 0.563.0
IA OCR: Google Gemini 3 Flash (opcional)
API: Fetch API (nativa)
Persistência: LocalStorage (navegador)
```

---

## 📁 ARQUITETURA DE ARQUIVOS

```
audesp_v4/
├── App.tsx                    # Componente principal com UI e lógica
├── audespService.ts           # Serviço de APIs (auth, transmit, query, validate)
├── types.ts                   # Interfaces TypeScript (AudespDocument, etc.)
├── schema.ts                  # Schema v1.9 e enumerações AUDESP
├── index.tsx                  # Entry point React
├── index.html                 # HTML template Vite
├── vite.config.ts             # Configuração Vite
├── tsconfig.json              # Configuração TypeScript
├── package.json               # Dependências
└── metadata.json              # Metadados da extensão
```

---

## 🚀 COMO USAR

### 1. Login
```
Email: seu_email@audesp.tce.sp.gov.br
Senha: sua_senha_audesp
```
→ Sistema autentica via API real e armazena JWT

### 2. Preencher Formulário
- Navegue pelas 15 abas
- Dados são salvos automaticamente em LocalStorage
- Use botão "Extrair com IA" para OCR de documentos

### 3. Validar Documento
- Clique em "Validar" para verificar conformidade
- Erros são listados no console de auditoria com emoji ❌
- Sucesso mostrado em verde ✅

### 4. Transmitir
- Clique em "Transmitir TCE-SP"
- Documento é enviado como JSON via API real
- Protocolo retornado e exibido
- Log registrado no console

### 5. Consultar Transmissão Anterior
- Clique em "Consultar"
- Insira número do protocolo
- Status retornado da API real

---

## 🔧 COMO TESTAR COM CREDENCIAIS REAIS

### Pré-requisitos
1. Credenciais de acesso ao AUDESP Piloto (TCE-SP)
2. Código de município e entidade cadastrados
3. Dados de empregados, bens, contratos, etc.

### Passos de Teste
```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm run dev

# 3. Abrir http://localhost:5173

# 4. Fazer login com credenciais reais
# POST https://audesp-piloto.tce.sp.gov.br/login
# Header: x-authorization: email:senha

# 5. Preencher todas as 15 abas

# 6. Clicar em "Validar" para checar schema v1.9

# 7. Clicar em "Transmitir TCE-SP"
# POST https://audesp-piloto.tce.sp.gov.br/f5/enviar-prestacao-contas-convenio
# Body: FormData com documentoJSON

# 8. Copiar protocolo retornado

# 9. Clicar em "Consultar"
# GET https://audesp-piloto.tce.sp.gov.br/f5/consulta/{protocolo}
```

---

## 🎯 ENUMERAÇÕES AUDESP IMPLEMENTADAS

### Vigência
```typescript
['DIAS', 'MESES', 'ANOS', 'INDETERMINADA']
```

### Natureza de Contratação
```typescript
['PRESTACAO_SERVICOS', 'FORNECIMENTO_BENS', 'OBRA', 'CONSULTORIA']
```

### Critério de Seleção
```typescript
['LICITACAO', 'TOMADA_PRECO', 'DISPENSA', 'INEXIGIBILIDADE']
```

### Fonte de Recurso
```typescript
['MUNICIPAL', 'ESTADUAL', 'FEDERAL', 'PROPRIO']
```

### Meio de Pagamento
```typescript
['TRANSFERENCIA', 'CHEQUE', 'DEBITO', 'DINHEIRO']
```

### Parecer Conclusivo
```typescript
['FAVORAVEL', 'RESSALVAS', 'CONTRARIO']
```

### Rateio
```typescript
['INTEGRAL', 'PROPORCIONAL']
```

---

## 📝 RELATÓRIO DE VALIDAÇÃO

A ferramenta gera relatório técnico com:
- ✅ Documentos válidos (campo verde)
- ❌ Erros de validação (campo vermelho)
- ⚠️ Avisos de conformidade
- 📊 Detalhes técnicos completos

Exemplo de erro:
```
❌ Empregado 1: CPF inválido (deve ter 11 dígitos)
❌ Doc. Fiscal 2: Data de emissão em formato inválido (use YYYY-MM-DD)
❌ Relatório de Atividades: Resultados quantitativos é obrigatório
```

---

## 🔄 FLUXO DE FUNCIONAMENTO

```
┌─────────────────┐
│   1. LOGIN      │ ← Email + Senha
└────────┬────────┘
         ↓
┌─────────────────────────────┐
│   2. AUTENTICAÇÃO API       │ ← POST /login
│   (Retorna JWT Bearer)      │
└────────┬────────────────────┘
         ↓
┌─────────────────────────────┐
│   3. PREENCHER FORMULÁRIO   │ ← 15 abas
│   (AutoSave em LocalStorage)│
└────────┬────────────────────┘
         ↓
┌─────────────────────────────┐
│   4. VALIDAR (Schema v1.9)  │ ← validateDocument()
└────────┬────────────────────┘
         ↓
┌─────────────────────────────┐
│   5. TRANSMITIR PARA TCE-SP │ ← POST /f5/enviar...
│   (Retorna Protocolo)       │
└────────┬────────────────────┘
         ↓
┌─────────────────────────────┐
│   6. CONSULTAR STATUS       │ ← GET /f5/consulta/{protocolo}
│   (Resultado em JSON)       │
└─────────────────────────────┘
```

---

## ⚠️ TRATAMENTO DE ERROS

### Autenticação
- CORS bloqueado → "Falha de Rede: Servidor AUDESP inacessível"
- Credenciais inválidas → Erro da API exibido
- Token ausente → "Resposta do servidor sem token"

### Transmissão
- Validação falha → Lista de erros exibida
- API indisponível → "Erro de Transmissão: Servidor caiu"
- JSON inválido → Erro parseado da resposta

### Consulta
- Protocolo não encontrado → Resposta vazia da API
- Token expirado → "Erro CORS" ou "Unauthorized"

---

## 🎨 INTERFACE VISUAL

### Tema
- Dark mode para sidebar (background #020617)
- Light mode para formulário (background #f8fafc)
- Accents em vermelho (#b91c1c) para ações críticas
- Green (#16a34a) para sucesso
- Red (#dc2626) para erros
- Blue (#0ea5e9) para informações

### Componentes
- ✅ TabRenderer com 15 abas
- ✅ Formulários dinâmicos (adicionar/remover itens)
- ✅ OCR/IA Gemini integrado
- ✅ Console de auditoria em tempo real
- ✅ Modal de consulta de protocolo
- ✅ JSON viewer com syntax highlight

---

## 🔐 SEGURANÇA

- ✅ JWT Bearer token armazenado em localStorage
- ✅ Requisições CORS com Authorization header
- ✅ Validação de formato antes de transmissão
- ✅ Tratamento seguro de erros (sem exposição de dados sensíveis)
- ✅ Logout com limpeza de token

---

## 📞 SUPORTE AUDESP

**Portal**: https://audesp-piloto.tce.sp.gov.br
**Email**: contato@tce.sp.gov.br
**Documentação**: Schema JSON v1.9 do TCE-SP

---

**Versão**: 1.9.4  
**Data de Implementação**: 29/01/2026  
**Compatibilidade**: Chrome, Firefox, Safari, Edge  
**Tipo de Aplicação**: SPA React + Vite  

🎉 **Sistema pronto para transmissão real de Prestações de Contas de Convênios ao TCE-SP!**
