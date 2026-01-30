# OCR Sistema CGOF - Prestação de Contas AUDESP

## 📋 Sumário da Implementação

O sistema foi completamente reformulado e agora inclui funcionalidades avançadas de **OCR (Optical Character Recognition)** para extração automática de dados de documentos e PDF.

## 🎯 Funcionalidades Implementadas

### 1. **OCR Modal (OCRModal.tsx)**
- Componente reutilizável para upload e processamento de imagens/PDFs
- Interface intuitiva com drag-and-drop
- Visualização de texto extraído e confiança da extração
- Seleção de campos com checkboxes
- Suporte a múltiplos tipos de documentos

### 2. **Serviço OCR (ocrService.ts)**
- **extractTextFromImage()**: Extrai texto de imagens usando Tesseract.js
- **extractTextFromPDF()**: Converte PDF em imagens e extrai texto
- **extractFieldsFromText()**: Identifica campos estruturados (CPF, CNPJ, datas, valores)
- **mapFieldsToDocument()**: Mapeia campos extraídos para estrutura AUDESP

### 3. **Integração nos Formulários**
Botões OCR adicionados aos seguintes formulários:

#### ✅ **Implementados com Botão OCR:**
- **ABA 3 - Empregados**: Extrai CPF, data admissão, demissão, CBO, salário
- **ABA 5 - Contratos**: Extrai número, data, valor, nome credor
- **ABA 6 - Documentos Fiscais**: Extrai número NF, data emissão, valor bruto
- **ABA 7 - Pagamentos**: Extrai referência, data, valor, banco, agência, conta
- **ABA 8 - Saldos**: Extrai informações bancárias e saldos

#### 🌐 **Botão Global OCR:**
- Disponível no header principal (botão roxo "OCR")
- Permite importar dados para qualquer campo do formulário
- Extração genérica com mapeamento automático

## 🔧 Tecnologias Utilizadas

```json
{
  "tesseract.js": "^4.1.1",      // OCR - Extração de texto
  "pdf-lib": "^1.17.1",           // Manipulação de PDFs
  "pdfjs-dist": "^4.2.0"          // Parsing de PDFs
}
```

## 📊 Fluxo de Funcionamento

```
Usuário clica em "OCR"
         ↓
Abre Modal de Upload
         ↓
Upload de Imagem/PDF
         ↓
Processamento Tesseract
         ↓
Extração de Campos
         ↓
Visualização em Modal
         ↓
Seleção de Campos
         ↓
Aplicar ao Formulário
         ↓
Auto-fill com dados extraídos
```

## 🎨 Padrões de Extração

### Campos Detectados Automaticamente:

```typescript
CPF: 123.456.789-00 → 12345678900
CNPJ: 12.345.678/0001-90 → 12345678000190
Data: 31/12/2023 ou 2023-12-31
Valor: R$ 1.234,56 ou 1234.56
Endereço: [detecção contextual]
Nome: [detecção contextual]
Banco/Agência/Conta: [padrões específicos]
```

### Mapeamento Contextual:

Busca por palavras-chave nos documentos:
- "CPF", "Documento", "documento_numero"
- "Data de Admissão", "Admissão", "admissao"
- "Salário", "Remuneração"
- "Endereço", "Rua", "Avenida"
- "Valor", "R$", "Total"

## 💡 Exemplos de Uso

### Exemplo 1: Importar Empregado
1. Clique na aba "EMPREGADOS"
2. Clique no botão "OCR" na seção
3. Faça upload de imagem/PDF da carteira de trabalho
4. Selecione os campos desejados
5. Sistema auto-preenche CPF, data admissão, CBO, salário

### Exemplo 2: Importar Nota Fiscal
1. Clique na aba "DOCUMENTOS FISCAIS"
2. Clique no botão "OCR" na seção
3. Faça upload de imagem/PDF da nota fiscal
4. Sistema extrai automaticamente:
   - Número da NF
   - Data de emissão
   - Valor total
   - Nome do credor
5. Clique "Usar Dados" para aplicar

### Exemplo 3: Importar Dados Bancários
1. Clique na aba "SALDOS"
2. Clique no botão "OCR" na seção "Contas Correntes"
3. Faça upload de extrato bancário (PDF ou imagem)
4. Sistema identifica:
   - Banco
   - Agência
   - Conta Corrente
   - Saldo
   - Data do saldo
5. Confirme e dados são preenchidos

## 🚀 Recursos Avançados

### Confiança de Extração
- Sistema calcula percentual de confiança da OCR
- Exibido no modal (ex: "95% confiança")
- Baseado em scores do Tesseract

### Processamento de PDFs Multi-página
- Processa até 5 primeiras páginas
- Extrai texto de cada página
- Combina resultados
- OCR em cada página para máxima precisão

### Validação Inteligente
- Campos obrigatórios marcados com ✓
- Tipos de dados validados automaticamente
- CPF/CNPJ validados contra padrões
- Datas formatadas corretamente

## 📱 Interface Visual

### Modal OCR
- **Cor Primária**: Azul (#0066cc)
- **Cor Secundária**: Roxo (#7c3aed) - Botões OCR
- **Zona Upload**: Área com drag-and-drop
- **Resultado**: Lista de campos com checkboxes
- **Visualização**: Texto completo em expandable

### Ícones
- 📤 Upload Icon - Botão de arquivo
- 🔍 Scan Icon - Botão OCR
- ✓ Check Icon - Confirmar
- ✗ X Icon - Cancelar

## ⚙️ Configuração

### Dependências Instaladas
```bash
npm install tesseract.js pdf-lib pdfjs-dist --legacy-peer-deps
```

### Variáveis de Ambiente
Nenhuma variável adicional necessária. Sistema funciona out-of-the-box.

## 🧪 Testes Recomendados

1. **Teste de Imagem**: Upload JPG/PNG de documento
2. **Teste de PDF**: Upload PDF simples (1 página)
3. **Teste de PDF Multi-página**: Upload PDF com múltiplas páginas
4. **Teste de Seleção**: Desselecionar campos antes de aplicar
5. **Teste de Mapeamento**: Verificar se campos mapeiam corretamente

## 📊 Estrutura de Dados Extraídos

```typescript
interface OCRResult {
  fullText: string;              // Texto completo extraído
  confidence: number;            // Confiança 0-1
  fieldMappings: {               // Campos identificados
    cpf?: string;
    cnpj?: string;
    data?: string;
    valor?: string;
    nome?: string;
    endereco?: string;
    banco?: string;
    agencia?: string;
    conta?: string;
    [key: string]: string;       // Campos dinâmicos
  }
}
```

## 🔐 Privacidade e Segurança

- **Processamento Local**: OCR é executado no navegador do usuário
- **Sem Upload de Servidor**: Arquivos não são enviados para servidores externos
- **Cache Local**: Documentos salvos em localStorage
- **Sem Histórico**: Dados não são armazenados após fechar modal

## 📝 Notas Importantes

1. **Qualidade de Entrada**: OCR funciona melhor com imagens claras e bem legíveis
2. **Idioma**: Sistema otimizado para português (Brasil)
3. **Processamento**: Pode levar alguns segundos dependendo do tamanho do PDF
4. **Navegador**: Requer navegador moderno com suporte a Web Workers

## 🎯 Próximas Melhorias Potenciais

- [ ] Suporte para múltiplos idiomas
- [ ] Treinamento de modelo para documentos AUDESP específicos
- [ ] Corta automática de documentos antes do OCR
- [ ] Histórico de extrações anterior
- [ ] Preview em tempo real durante upload
- [ ] Exportação de relatório de extração

## 📞 Suporte

Para reportar issues ou solicitar melhorias, utilize os logs do sistema visíveis no painel direito da aplicação.

---

**Versão**: 1.0  
**Data**: Janeiro 2026  
**Status**: ✅ Produção
