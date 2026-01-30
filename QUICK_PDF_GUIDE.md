# Guia Rápido de Uso - Leitor de PDF

## O que foi implementado?

Um leitor de PDF completo e interativo que foi integrado **em todos os 15 itens do formulário AUDESP**. Agora você pode:

✅ Carregar qualquer PDF para leitura
✅ Navegar entre páginas
✅ Ajustar o zoom da visualização
✅ **Selecionar texto diretamente do PDF**
✅ Copiar o texto selecionado
✅ **Aplicar o texto ao campo automaticamente**

## Onde Encontrar?

Cada campo do formulário agora tem um botão **"PDF"** laranja:

```
┌─────────────────────────────────────────────────────┐
│ Descrição                              [PDF]         │
├─────────────────────────────────────────────────────┤
│ [                                    ]               │
└─────────────────────────────────────────────────────┘
                               ↑
                    Novo botão PDF aqui
```

## Passo a Passo de Uso

### 1️⃣ Abrir o Leitor de PDF

```
Clique no botão [PDF] ao lado de qualquer campo
           ↓
Uma janela modal se abrirá
```

### 2️⃣ Carregar um PDF

```
┌─────────────────────────────────────────────────────────────────┐
│  Leitor de PDF - [Nome do Campo]                         [X]    │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────────────────────────────────────────────┐       │
│  │                                                      │       │
│  │             [Carregar PDF]                          │       │
│  │  Clique para selecionar seu arquivo PDF             │       │
│  │                                                      │       │
│  └──────────────────────────────────────────────────────┘       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

### 3️⃣ Visualizar o PDF

```
┌──────────────────────────────────────────────────────────────────┐
│  Leitor de PDF - [Nome do Campo]                         [X]    │
├───────────────────────────────┬─────────────────────────────────┤
│                               │  TEXTO SELECIONADO              │
│  ┌──────────────────────────┐ │  ┌────────────────────────────┐ │
│  │                          │ │  │                            │ │
│  │   [Visualização PDF]     │ │  │  Seu texto aqui aparecerá  │ │
│  │                          │ │  │  quando selecionado        │ │
│  │   - Anterior | 1 de 5    │ │  │  no PDF                    │ │
│  │   - Próxima             │ │  │                            │ │
│  │   Zoom: - | 150% | +    │ │  ├────────────────────────────┤ │
│  │                          │ │  │ [Copiar Texto]             │ │
│  └──────────────────────────┘ │  │ [Aplicar ao Campo] ← CLIQUE│ │
│                               │  │ [Limpar Seleção]           │ │
│                               │  └────────────────────────────┘ │
└───────────────────────────────┴─────────────────────────────────┘
```

### 4️⃣ Selecionar Texto

```
1. Clique e arraste no PDF para selecionar o texto
   ┌────────────────────────────┐
   │ CNPJ: 12.345.678/0001-90   │ ← Selecione aqui
   │ Data: 15/01/2026          │
   └────────────────────────────┘

2. O texto aparece no painel à direita

3. Clique em [Aplicar ao Campo] para inserir automaticamente
```

### 5️⃣ Resultado

```
Antes:
┌─────────────────────────────────┐
│ CNPJ                 [PDF]      │
├─────────────────────────────────┤
│ [                    ]          │
└─────────────────────────────────┘

Depois (após clicar em "Aplicar ao Campo"):
┌─────────────────────────────────┐
│ CNPJ                 [PDF]      │
├─────────────────────────────────┤
│ [12.345.678/0001-90 ]          │
└─────────────────────────────────┘
   ↑ Texto inserido automaticamente!
```

## Recursos Principais

| Recurso | Como Usar |
|---------|-----------|
| **Carregar PDF** | Clique no botão [Carregar PDF] e selecione arquivo |
| **Navegar Páginas** | Botões "← Anterior" e "Próxima →" |
| **Zoom In** | Clique no botão "+", máximo 250% |
| **Zoom Out** | Clique no botão "-", mínimo 50% |
| **Selecionar Texto** | Clique e arraste no PDF com o mouse |
| **Copiar** | Clique em [Copiar Texto] para clipboard |
| **Aplicar** | Clique em [Aplicar ao Campo] para inserir no campo |
| **Limpar Seleção** | Clique em [Limpar Seleção] para desselecionar |
| **Fechar Modal** | Clique em [X] no canto superior direito |

## Campos Que Têm Leitor PDF

**Todos os 15 itens do formulário:**

1. ✅ **IDENTIFICAÇÃO** - Município, Entidade, Ano, Mês
2. ✅ **AJUSTE** - Código Ajuste, Retificação
3. ✅ **EMPREGADOS** - CPF, Datas, Salário, etc
4. ✅ **BENS** - Descrição em todas as categorias
5. ✅ **CONTRATOS** - Número, Dados Credor, Objeto, etc
6. ✅ **DOCUMENTOS** - NF, Credor, Datas, Valores
7. ✅ **PAGAMENTOS** - Data, Valor, Banco, Agência
8. ✅ **SALDOS** - Banco, Agência, Conta, Saldos
9. ✅ **RECEITAS** - Repasses, Outras Receitas, Próprios
10. ✅ **AJUSTES** - Retificações e Inclusões
11. ✅ **CEDIDOS** - Nome, CPF, Cargo, Períodos
12. ✅ **GLOSAS** - Descontos, Devoluções, Glosas
13. ✅ **EMPENHOS** - Empenhos, Repasses
14. ✅ **ATIVIDADES** - Programas, Metas, Resultados
15. ✅ **PARECERES** - Entidade, Responsáveis, Declarações

## Exemplos de Uso

### Exemplo 1: Extrair CNPJ de um PDF

```
1. Campo: "CNPJ Entidade"
2. Clique em [PDF]
3. Carregue o arquivo com o PDF da entidade
4. Selecione o CNPJ no documento (clique e arraste)
5. Clique em [Aplicar ao Campo]
6. O CNPJ aparece automaticamente no campo ✓
```

### Exemplo 2: Copiar Descrição de Contrato

```
1. Campo: "Descrição do Contrato"
2. Clique em [PDF]
3. Carregue o arquivo com o contrato
4. Selecione o texto descritivo
5. Clique em [Copiar Texto]
6. Feche o modal (X)
7. Cole em qualquer outro lugar (Ctrl+V)
```

### Exemplo 3: Extrair Valores Numéricos

```
1. Campo: "Valor Bruto R$" (campo numérico)
2. Clique em [PDF]
3. Carregue o documento fiscal
4. Selecione o valor (ex: "R$ 1.250,00")
5. Clique em [Aplicar ao Campo]
6. O valor é automaticamente convertido: 1250 ✓
```

## Dicas Úteis

💡 **Para PDFs Digitalizados (imagens):**
- Se o PDF não permite seleção de texto (é uma imagem scaneada)
- Use a funcionalidade OCR disponível em outra aba
- Ou imprima e digitalize novamente em melhor qualidade

💡 **Para Múltiplos Campos:**
- Você pode usar o mesmo PDF em vários campos
- Basta clicar em [PDF] novamente para reutilizar o documento carregado

💡 **Para Valores Numéricos:**
- Selecione o valor com símbolos (R$, %, etc)
- Será convertido automaticamente para número puro

💡 **Para Textos Longos:**
- O painel lateral permite ver todo o texto selecionado
- Use [Copiar Texto] para copiar textos longos facilmente

## Troubleshooting

### ❌ "O botão PDF não aparece"
✅ **Solução:** Recarregue a página (F5)

### ❌ "Não consigo selecionar texto"
✅ **Solução:** 
- Tente clicar e arrastar novamente
- Se for PDF com imagem, use OCR
- Verifique se o PDF não é protegido

### ❌ "A página não renderiza"
✅ **Solução:**
- Verifique se o PDF não está corrompido
- Tente abrir com outro leitor de PDF
- Carregue um PDF diferente para testar

### ❌ "O texto não foi inserido"
✅ **Solução:**
- Clique em [Aplicar ao Campo] em vez de [Copiar Texto]
- Verifique se o campo não está desabilitado
- Feche o modal após aplicar o texto

## Informações Técnicas

| Item | Detalhes |
|------|----------|
| **Biblioteca** | pdfjs-dist (renderização de PDF) |
| **Componente** | PdfReaderModal.tsx |
| **Integração** | FieldComponent.tsx |
| **Suporte** | Todos os navegadores modernos |
| **Tamanho** | ~2MB (incluindo worker PDF) |
| **Performance** | Otimizado para documentos até 100 páginas |

## Contato / Suporte

Para reportar problemas ou sugerir melhorias:
- Verifique a documentação completa: `PDF_READER_DOCUMENTATION.md`
- Consulte os logs do navegador (F12 → Console)
- Teste com um PDF diferente para isolar o problema
