# Funcionalidade de Salvar/Carregar JSON - Guia do Usuário

**Data:** 30 de Janeiro de 2026  
**Status:** ✅ Implementado

---

## 📋 Visão Geral

O sistema AUDESP v4 permite **salvar o estado atual do formulário como arquivo JSON** e **carregar arquivos JSON previamente exportados** para continuar preenchendo ou fazer alterações.

Isso é útil para:
- ✅ Salvar trabalho em progresso
- ✅ Compartilhar dados entre computadores
- ✅ Fazer backup de informações
- ✅ Revisar dados antes de transmitir

---

## 🎯 Como Usar

### 1️⃣ Salvar Formulário como JSON (Download)

#### Passo a Passo:
1. **Preencha o formulário** com as informações desejadas
2. Na **barra superior de botões**, clique em **"EXPORTAR"** (botão branco com ícone de seta para baixo)
3. O navegador **automaticamente fará download** de um arquivo `.json`

#### Nome do Arquivo:
```
audesp_prestacao_contas_YYYY-MM-DD.json

Exemplo: audesp_prestacao_contas_2026-01-30.json
```

#### O Que Contém:
- ✅ **Todos os campos** preenchidos no formulário
- ✅ **Todas as abas** (15 tabs)
- ✅ **Todos os itens** em arrays (funcionários, bens, contratos, etc.)
- ✅ **Timestamps** e metadados
- ✅ **Estrutura completa** validada

#### Localização do Arquivo:
- **Windows**: `C:\Users\[seu-usuario]\Downloads\`
- **Mac**: `~/Downloads/`
- **Linux**: `~/Downloads/`

---

### 2️⃣ Carregar JSON Salvo (Upload)

#### Passo a Passo:
1. Na **barra superior de botões**, clique em **"CARREGAR"** (botão branco com ícone de seta para cima)
2. Uma janela de seleção de arquivo abrirá
3. **Selecione um arquivo `.json`** que foi exportado anteriormente
4. O formulário será **preenchido automaticamente**

#### Localizando Arquivos:
- Procure em `Downloads` ou onde você salvou o arquivo
- Procure por arquivos com padrão: `audesp_prestacao_contas_*.json`

#### Confirmação:
Você verá a mensagem:
```
✅ JSON carregado com sucesso! Formulário atualizado.
```

---

## 🔄 Workflow Completo: Salvar e Carregar

### Cenário 1: Trabalho em Progresso
```
DIA 1:
  1. Preenche formulário (Tab 1-5)
  2. Clica "EXPORTAR"
  3. Arquivo salvo: audesp_prestacao_contas_2026-01-30.json

DIA 2:
  1. Clica "CARREGAR"
  2. Seleciona arquivo do dia anterior
  3. Continua preenchendo (Tab 6-15)
  4. Clica "EXPORTAR" novamente com dados completos
```

### Cenário 2: Compartilhamento de Dados
```
PESSOA A:
  1. Preenche dados do formulário
  2. Clica "EXPORTAR"
  3. Envia arquivo: audesp_prestacao_contas_2026-01-30.json

PESSOA B:
  1. Recebe arquivo por e-mail ou pen drive
  2. Clica "CARREGAR"
  3. Seleciona arquivo recebido
  4. Revisa e faz alterações
  5. Clica "EXPORTAR" com versão atualizada
```

### Cenário 3: Revisão Antes de Transmitir
```
USUÁRIO:
  1. Preenche formulário completamente
  2. Clica "EXPORTAR" para backup
  3. Clica "VALIDAR" para verificar erros
  4. Se erros encontrados, clica "CARREGAR" para voltar
  5. Faz alterações
  6. Clica "EXPORTAR" novamente (atualiza arquivo)
  7. Clica "TRANSMITIR" após validação completa
```

---

## 🔒 Segurança e Confiabilidade

### Validação Automática
- ✅ Arquivo JSON é **validado** ao ser carregado
- ✅ **Estrutura** é verificada
- ✅ **Tipos de dados** são validados
- ✅ **Arrays obrigatórios** são garantidos

### Merge Inteligente
O sistema usa **deep merge** ao carregar:
- ✅ Mantém estrutura original do formulário
- ✅ Substitui apenas campos presentes no arquivo
- ✅ Não apaga dados existentes
- ✅ Compatível com múltiplas versões

### Mensagens de Erro
Se houver problema:
```
❌ Erro: arquivo JSON inválido ou corrupto
```
Neste caso:
1. Verifique se o arquivo é válido
2. Tente novamente
3. Se persistir, use um arquivo de backup

---

## 📊 Estrutura do Arquivo JSON

Exemplo simplificado:
```json
{
  "id_instituicao": "123456",
  "cnpj": "12.345.678/0001-90",
  "nome_instituicao": "Meu Órgão Público",
  "identificacao_responsavel": {
    "nome": "João Silva",
    "cpf": "123.456.789-00"
  },
  "relacao_empregados": [
    {
      "cpf": "111.222.333-44",
      "data_admissao": "2020-01-15",
      "cbo": "2514-05",
      "salario_contratual": 3500.00
    }
  ],
  "contratos": [ ... ],
  "documentos_fiscais": [ ... ],
  ...
}
```

### Campos Principais:
- ✅ `id_instituicao` - ID único da instituição
- ✅ `cnpj` - CNPJ do órgão
- ✅ `nome_instituicao` - Nome completo
- ✅ `identificacao_responsavel` - Dados do responsável
- ✅ `relacao_empregados` - Array de funcionários
- ✅ `contratos` - Array de contratos
- ✅ `documentos_fiscais` - Array de documentos
- ✅ Mais 10+ arrays de dados

---

## ⚠️ Dicas Importantes

### ✅ Faça:
- ✅ **Salve regularmente** enquanto preenche
- ✅ **Nomeie os arquivos** com datas: `audesp_2026-01-30.json`
- ✅ **Mantenha backups** de versões importantes
- ✅ **Valide antes de exportar** final para transmissão
- ✅ **Compartilhe via e-mail ou pen drive** criptografado

### ❌ Não Faça:
- ❌ **Não edite o arquivo JSON** manualmente (sem conhecimento técnico)
- ❌ **Não renomeie** para extensão diferente (precisa ser `.json`)
- ❌ **Não compartilhe** com pessoas não autorizadas
- ❌ **Não apague** arquivos antes de transmitir
- ❌ **Não carregar** arquivos de fontes desconhecidas

---

## 🛠️ Troubleshooting

### Problema: "Erro: arquivo JSON inválido"

**Causa 1: Arquivo corrompido**
- Solução: Carregue um backup anterior

**Causa 2: Arquivo foi editado manualmente**
- Solução: Use um JSON editor online para validar
- Link: https://jsonlint.com/

**Causa 3: Arquivo não é `.json`**
- Solução: Renomeie para `.json`

### Problema: Dados não foram carregados

**Causa: Arquivo com estrutura diferente**
- Solução: Valide com botão "VALIDAR" após carregar
- O sistema fará merge automático

### Problema: Arquivo muito grande

**Causa: Muitos registros (> 10MB)**
- Solução: Divida em múltiplos arquivos menores
- Carregue cada um separadamente

---

## 📱 Compatibilidade

| Navegador | Salvar (Export) | Carregar (Import) | Status |
|-----------|-----------------|-------------------|--------|
| Chrome | ✅ Sim | ✅ Sim | ✅ Completo |
| Firefox | ✅ Sim | ✅ Sim | ✅ Completo |
| Safari | ✅ Sim | ✅ Sim | ✅ Completo |
| Edge | ✅ Sim | ✅ Sim | ✅ Completo |
| Internet Explorer | ⚠️ Limitado | ⚠️ Limitado | ⚠️ Legado |

---

## 🔐 Dados Armazenados

### No Navegador (Local Storage):
- ✅ Token de autenticação
- ✅ Último documento aberto
- ✅ Histórico de transmissões
- ✅ Histórico de consultas

### No Arquivo JSON Exportado:
- ✅ **TODOS** os dados do formulário
- ✅ **NENHUMA** informação sensível é oculta
- ✅ **Mantenha em local seguro**

---

## 📞 Suporte

### Perguntas Frequentes

**P: Posso compartilhar o arquivo JSON?**
R: Sim, mas apenas com pessoas autorizadas. Contém dados confidenciais.

**P: Quanto tempo o arquivo fica válido?**
R: Indefinidamente. Arquivo JSON é versionado automaticamente.

**P: Posso carregar arquivo de versão anterior?**
R: Sim. O sistema faz merge automático e compatibiliza.

**P: O arquivo é criptografado?**
R: Não. Se tiver dados sensíveis, criptografe com ferramentas externas.

**P: Posso fazer backup automático?**
R: Clique "EXPORTAR" regularmente. O navegador salva em Downloads.

---

## ✨ Resumo dos Botões

| Botão | Ação | Atalho | Resultado |
|-------|------|--------|-----------|
| **CARREGAR** | Abre seletor de arquivo JSON | - | Carrega dados no formulário |
| **JSON** | Mostra/esconde visualização do JSON | - | Display do JSON atual |
| **EXPORTAR** | Faz download do formulário como JSON | - | Arquivo `.json` no Downloads |
| **VALIDAR** | Valida preenchimento | - | Mensagem de validação |

---

## 🎓 Tutorial Completo

### Passo 1: Primeiro Acesso
```
1. Faça login com suas credenciais AUDESP
2. Deixe a aba 1 (Identificação) aberta
3. Comece a preencher
```

### Passo 2: Salvamento Periódico
```
A cada 30 minutos:
1. Clique "EXPORTAR"
2. Arquivo salva em Downloads
3. Continua trabalho
```

### Passo 3: Próximo Dia
```
Ao voltar:
1. Clique "CARREGAR"
2. Selecione arquivo do dia anterior
3. Continua onde parou
```

### Passo 4: Finalização
```
Antes de transmitir:
1. Clique "VALIDAR"
2. Corrija erros encontrados
3. Clique "EXPORTAR" (backup final)
4. Clique "TRANSMITIR"
```

---

## 📚 Documentação Relacionada

- [QUICKSTART.md](QUICKSTART.md) - Guia de início rápido
- [IMPLEMENTATION_REPORT.md](IMPLEMENTATION_REPORT.md) - Documentação técnica
- [DOCUMENTATION_INDEX.md](DOCUMENTATION_INDEX.md) - Índice completo

---

**Status:** ✅ Implementado e Testado  
**Última Atualização:** 30 de Janeiro de 2026  
**Versão:** 2.0
