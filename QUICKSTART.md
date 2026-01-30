# 🚀 CGOF - Guia de Início Rápido

## Sistema "CGOF-Prestação de Contas - Audesp" v1.9

### 📌 O Que é Este Sistema?

Este é um sistema profissional para preenchimento e transmissão de Prestações de Contas de Convênios segundo a especificação **AUDESP v1.9** com funcionalidades avançadas de OCR para extração automática de dados.

---

## 🎯 Começando

### 1️⃣ Acesso ao Sistema

```
URL: http://localhost:3000
```

### 2️⃣ Login

Você será solicitado a inserir credenciais AUDESP:
- **E-mail**: seu_email@audesp.gov.br
- **Senha**: sua_senha_audesp

> ℹ️ Sistema integrado com API AUDESP oficial

### 3️⃣ Navegação

O sistema possui **15 abas** no menu esquerdo:

| Aba | Nome | Descrição |
|-----|------|-----------|
| 1 | IDENTIFICAÇÃO | Dados básicos da prestação |
| 2 | AJUSTE | Código e tipo de ajuste |
| 3 | EMPREGADOS | Lista de empregados |
| 4 | BENS | Mobiliário e imobiliário |
| 5 | CONTRATOS | Contratos firmados |
| 6 | DOCUMENTOS | Documentos fiscais (NF) |
| 7 | PAGAMENTOS | Registros de pagamento |
| 8 | SALDOS | Saldos bancários |
| 9 | RECEITAS | Receitas e repasses |
| 10 | AJUSTES | Retificações e inclusões |
| 11 | CEDIDOS | Servidores cedidos |
| 12 | GLOSAS | Descontos e devoluções |
| 13 | EMPENHOS | Empenhos e repasses |
| 14 | ATIVIDADES | Atividades e resultados |
| 15 | PARECERES | Pareceres conclusivos |

---

## 🖼️ Funcionalidades Principais

### 📤 Botão Global OCR
Localizado no topo da página (botão roxo "OCR")
- Permite capturar dados de qualquer documento
- Suporta imagens (JPG, PNG) e PDFs
- Extração automática com IA

### 📋 Campos Obrigatórios
Campos marcados com ⭐ devem ser preenchidos antes de transmitir

### 📊 Visualização JSON
Botão "JSON" no topo para ver estrutura completa do documento

### ✅ Validação
Botão "Validar" verifica todos os campos antes de enviar

### 📤 Transmissão
Botão "Transmitir" envia documento para AUDESP e retorna protocolo

---

## 💻 Como Usar OCR

### Cenário 1: Adicionar Empregado com OCR

```
1. Acesse ABA 3 - EMPREGADOS
2. Clique no botão "OCR" (roxo com ícone de câmera)
3. Faça upload de:
   - Foto da carteira de trabalho, ou
   - PDF com dados de admissão, ou
   - Imagem de documento com informações
4. Aguarde processamento (alguns segundos)
5. Confirme os campos extraídos
6. Clique "Usar Dados"
7. Formulário será preenchido automaticamente
```

### Cenário 2: Importar Nota Fiscal com OCR

```
1. Acesse ABA 6 - DOCUMENTOS FISCAIS
2. Clique em "OCR" na seção
3. Faça upload de:
   - Foto da nota fiscal, ou
   - PDF da NF, ou
   - Imagem do recibo
4. Sistema extrai automaticamente:
   ✓ Número da nota
   ✓ Data de emissão
   ✓ Valor total
   ✓ Nome do fornecedor
5. Revise e confirme
6. Clique "Usar Dados"
```

### Cenário 3: Importar Extrato Bancário com OCR

```
1. Acesse ABA 8 - SALDOS
2. Clique em "OCR" em "Contas Correntes"
3. Faça upload do extrato bancário (PDF recomendado)
4. Sistema identifica automaticamente:
   ✓ Nome do banco
   ✓ Número da agência
   ✓ Número da conta
   ✓ Saldo
   ✓ Data do saldo
5. Confirme e aplique ao formulário
```

---

## 🎨 Interface e Design

### Cores da Aplicação
- **Azul Principal**: #0066cc (Campos, botões OK)
- **Roxo Secundário**: #7c3aed (Botões OCR)
- **Verde**: #059669 (Validação)
- **Vermelho**: Erros e exclusões
- **Cinza**: Campos desabilitados

### Componentes
- **Cards**: Áreas de informação agrupadas
- **Inputs**: Campos de texto, data, número
- **Selects**: Listas suspensas com opções
- **Textareas**: Áreas para textos longos
- **Checkboxes**: Seleções booleanas

---

## 📱 Painel de Logs

Localizado à direita da tela (fundo escuro):
- Mostra todas as ações do sistema
- Cores indicam tipo:
  - 🔵 Azul: Informações
  - 🟢 Verde: Sucesso
  - 🔴 Vermelho: Erros
- Botão "Limpar" remove histórico

---

## 💾 Salvamento Automático

O sistema salva automaticamente seu progresso:
- Todos os campos são salvos em **localStorage** do navegador
- Persiste mesmo fechando a aba/navegador
- Pode exportar em JSON a qualquer momento

### Exportar/Importar

**Exportar:**
```
1. Clique no botão JSON (eye icon)
2. Copie o JSON exibido
3. Salve em arquivo .json
```

**Importar:**
```
1. Clique no botão "JSON" (upload icon)
2. Selecione arquivo .json anterior
3. Sistema carrega todos os dados
```

---

## ✅ Checklist Antes de Transmitir

- [ ] Todos os campos obrigatórios preenchidos
- [ ] Datas em formato correto (DD/MM/YYYY)
- [ ] Valores numéricos sem símbolos
- [ ] CPF e CNPJ sem formatação
- [ ] Clique em "Validar" e confirme que passou
- [ ] Revise informações críticas
- [ ] Clique em "Transmitir"

---

## 🔄 Workflow Completo

```
┌─────────────────────────────────────────────────┐
│  1. LOGIN                                       │
│  Insira credenciais AUDESP                      │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│  2. PREENCHER DADOS (15 abas)                  │
│  - Manual ou com OCR                            │
│  - Salva automaticamente                        │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│  3. VALIDAR                                     │
│  Clique "Validar" para verificar tudo          │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│  4. REVISAR JSON                                │
│  Visualize estrutura completa                   │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│  5. TRANSMITIR                                  │
│  Clique "Transmitir" para enviar a AUDESP      │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│  6. PROTOCOLO RECEBIDO                          │
│  Anote número do protocolo                      │
└─────────────────────────────────────────────────┘
```

---

## 🚨 Troubleshooting

### Problema: OCR não reconhece documento
**Solução**: 
- Certifique-se que a imagem está clara
- Tente tirar foto com melhor iluminação
- Para PDF, converta para imagem primeiro

### Problema: Campo não foi preenchido pelo OCR
**Solução**:
- Desselecione o campo e tente novamente
- Verifique se a informação existe no documento
- Preencha manualmente

### Problema: Erro na validação
**Solução**:
- Clique "Validar" e leia os erros específicos
- Corrija cada erro conforme indicado
- Verifique formatos (datas, números, CPF)

### Problema: Dados não são salvos
**Solução**:
- Verifique se localStorage está ativado
- Tente usar outro navegador
- Verifique espaço em disco/memória

---

## 📞 Suporte e Contato

- **Site AUDESP**: https://www.audesp.gov.br
- **Email**: suporte@audesp.gov.br
- **Whatsapp**: +55 (xx) xxxxx-xxxx

---

## 📚 Documentação Completa

Para detalhes técnicos sobre OCR, visite: [OCR_DOCUMENTATION.md](OCR_DOCUMENTATION.md)

---

## 🎓 Dicas Profissionais

1. **Organize seus documentos**: Tenha todos prontos antes de começar
2. **Use OCR estrategicamente**: Para documentos estruturados (NF, extratos)
3. **Verifique sempre**: Não confie 100% no OCR, revise campos extraídos
4. **Backup regular**: Exporte JSON periodicamente como backup
5. **Use Chrome/Edge**: Melhor performance que Firefox em OCR

---

**Desenvolvido com ❤️ para AUDESP**  
**Versão**: 1.0 | **Data**: Janeiro 2026  
**Status**: ✅ Pronto para Produção
