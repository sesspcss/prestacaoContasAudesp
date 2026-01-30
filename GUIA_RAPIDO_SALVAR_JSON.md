# Quick Guide - Salvar e Carregar JSON

## 🎯 Atalhos Rápidos

```
SALVAR FORMULÁRIO:
  1. Preencha os campos
  2. Clique "EXPORTAR"
  3. Arquivo baixa em Downloads

CARREGAR FORMULÁRIO:
  1. Clique "CARREGAR"
  2. Selecione arquivo .json
  3. Formulário é preenchido automaticamente
```

---

## 📁 Botões JSON

| Botão | Ícone | Função | Resultado |
|-------|-------|--------|-----------|
| **CARREGAR** | ⬆️ Upload | Importa arquivo JSON | Preenche formulário |
| **JSON** | 👁️ Eye | Visualiza dados | Mostra JSON na tela |
| **EXPORTAR** | ⬇️ Download | Exporta arquivo JSON | Salva em Downloads |

---

## 🔄 Workflow Típico

### Dia 1: Salve o Trabalho
```
┌─────────────────────────────────┐
│  FORMULÁRIO (Aba 1-5 preenchida)│
└──────────────┬──────────────────┘
               │
          Clique em
         "EXPORTAR"
               │
               ▼
    audesp_prestacao_contas_
    2026-01-30.json
               │
               ▼
         (em Downloads)
```

### Dia 2: Continue o Trabalho
```
audesp_prestacao_contas_
2026-01-30.json
        │
    Clique em
   "CARREGAR"
        │
        ▼
┌─────────────────────────────────┐
│  FORMULÁRIO (Aba 1-5 preenchida)│
│  + DADOS DO DIA ANTERIOR        │
└──────────────┬──────────────────┘
               │
      Continue preenchendo
      (Aba 6-15)
               │
               ▼
          Clique em
         "EXPORTAR"
               │
               ▼
    audesp_prestacao_contas_
    2026-01-31.json
```

---

## 📋 O Que É Salvo

### Incluído no Arquivo JSON ✅
- ✅ Todos os 15 campos de abas
- ✅ Todos os arrays de dados
- ✅ Funcionários, contratos, bens, etc.
- ✅ Todos os valores numéricos
- ✅ Datas e períodos
- ✅ Estrutura completa

### Não Incluído ❌
- ❌ Dados de login
- ❌ Token de autenticação
- ❌ Histórico de navegação

---

## 🖱️ Cliques Passo a Passo

### Para Salvar (EXPORTAR)
```
1. Clique no botão "EXPORTAR"
   └─ Localização: Barra superior de botões
   
2. Navegador abre dialog de download
   └─ Arquivo: audesp_prestacao_contas_DATE.json
   
3. Escolha local (geralmente Downloads)
   └─ Clique "Salvar"
```

### Para Carregar (CARREGAR)
```
1. Clique no botão "CARREGAR"
   └─ Localização: Barra superior de botões
   
2. Dialog de seleção de arquivo abre
   └─ Procure arquivo .json
   
3. Selecione arquivo
   └─ Clique "Abrir"
   
4. Mensagem de sucesso
   └─ "✅ JSON carregado com sucesso!"
```

---

## 🛠️ Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| "Arquivo não encontrado" | Certifique que selecionou arquivo `.json` |
| "JSON inválido" | Arquivo foi corrompido, use backup |
| "Dados não carregaram" | Clique "VALIDAR" para verificar |
| "Botão não funciona" | Refresque a página (F5) |

---

## 🎓 Exemplo Completo

### Situação:
Você está preenchendo uma prestação de contas e precisa guardar o trabalho de hoje para continuar amanhã.

### Passo 1: Preench Aba 1-5
```
├─ Aba 1 (Identificação) ✅
├─ Aba 2 (Responsável) ✅
├─ Aba 3 (Funcionários) ✅
├─ Aba 4 (Bens) ✅
└─ Aba 5 (Contratos) ✅
```

### Passo 2: Clique EXPORTAR
```
Botão "EXPORTAR" na barra superior
        ↓
Arquivo baixa: audesp_prestacao_contas_2026-01-30.json
        ↓
Salvo em: C:\Users\[seu-user]\Downloads\
```

### Passo 3: Próximo Dia, Clique CARREGAR
```
Botão "CARREGAR" na barra superior
        ↓
Seletor de arquivo abre
        ↓
Escolha: audesp_prestacao_contas_2026-01-30.json
        ↓
Clique "Abrir"
        ↓
Mensagem: ✅ JSON carregado com sucesso!
        ↓
Formulário preenchido com dados do dia anterior
```

### Passo 4: Continue Preenchendo
```
├─ Aba 6 (Documentos Fiscais)
├─ Aba 7 (Pagamentos)
├─ ... (Aba 8-15)
└─ Aba 15 (Pareceres)
```

### Passo 5: Salve Novamente
```
Clique "EXPORTAR"
        ↓
Arquivo: audesp_prestacao_contas_2026-01-31.json
        ↓
Agora contém TODAS as 15 abas preenchidas
```

### Passo 6: Transmita
```
Clique "VALIDAR" (verifica se tudo está OK)
        ↓
Se tudo certo: Clique "TRANSMITIR"
        ↓
Documento enviado ao servidor AUDESP
```

---

## 📊 Locais de Arquivos

### Windows
```
C:\Users\seu-usuario\Downloads\audesp_prestacao_contas_*.json
```

### Mac
```
~/Downloads/audesp_prestacao_contas_*.json
```

### Linux
```
~/Downloads/audesp_prestacao_contas_*.json
```

---

## ⚡ Dicas de Velocidade

### Salve Frequentemente
- A cada 30 minutos, clique "EXPORTAR"
- Múltiplas versões serão criadas
- Você terá backup do progresso

### Nomeie Claramente
- Arquivo já tem data: `audesp_prestacao_contas_2026-01-30.json`
- Você pode renomear adicionando versão:
  - `audesp_v1_2026-01-30.json`
  - `audesp_v2_reviso_2026-01-31.json`

### Use Pastas
- Crie pasta para cada mês:
  - `Downloads/AUDESP/Janeiro/`
  - `Downloads/AUDESP/Fevereiro/`

---

## 🔐 Segurança

### Dados no Arquivo
- ✅ CONTÉM todos os dados do formulário
- ✅ Mantenha em local seguro
- ✅ Não compartilhe com pessoas não autorizadas

### Proteção
- Arquivo é texto puro (JSON)
- Se precisar criptografar, use ferramentas externas
- Recomendado: WinRAR, 7-Zip com senha

---

## 💡 Casos de Uso

### 1. Backup Diário
```
17:00h → Clique "EXPORTAR" → Arquivo salvo
Próximo dia: Clique "CARREGAR" → Continua de onde parou
```

### 2. Compartilhamento
```
Pessoa A: Clica "EXPORTAR"
Pessoa B: Recebe arquivo por email
Pessoa B: Clica "CARREGAR" → Abre dados de Pessoa A
```

### 3. Revisão
```
Clica "JSON" → Visualiza dados em formato JSON
Clica "VALIDAR" → Verifica se há erros
Faz correções
Clica "EXPORTAR" → Salva versão corrigida
```

---

**Versão:** 1.0  
**Data:** 30 de Janeiro de 2026  
**Rápido e Prático!**
