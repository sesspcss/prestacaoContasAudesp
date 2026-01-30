import Tesseract from 'tesseract.js';

export interface OCRResult {
  fullText: string;
  confidence: number;
  fieldMappings: Record<string, string>;
}

// Common field patterns for AUDESP documents
const FIELD_PATTERNS: Record<string, RegExp[]> = {
  cpf: [/(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{2})/g],
  cnpj: [/(\d{2})[.\s-]?(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{4})[.\s-]?(\d{2})/g],
  data: [/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/g],
  valor: [/R?\s?\$?\s?([\d,.]+)/g],
  nome: [/(?:Nome|name|NOME|Entidade|entidade):\s*([^\n,;]+)/gi],
  endereco: [/(?:Endereço|endereco|Rua|Av\.|Avenida)[\s:]?([^\n,;]+)/gi],
  numero: [/Nº?\s?(\d+)/gi],
  agencia: [/(?:Agência|agencia)[\s:]?(\d+)/gi],
  conta: [/(?:Conta|conta)[\s:]?([0-9\-]+)/gi],
  banco: [/(?:Banco|banco)[\s:]?([^\n,;]+)/gi],
};

// Intelligent field mapping based on context
const contextualMappings: Record<string, string[]> = {
  'cpf': ['CPF', 'cpf', 'documento', 'Documento'],
  'cnpj': ['CNPJ', 'cnpj', 'CNPJ'],
  'data_admissao': ['Data de Admissão', 'Data Admissão', 'Admissão', 'admissao'],
  'data_demissao': ['Data de Demissão', 'Data Demissão', 'Demissão', 'demissao'],
  'salario': ['Salário', 'salário', 'Remuneração', 'remuneração'],
  'endereco': ['Endereço', 'endereco', 'Rua', 'Av'],
  'nome_entidade': ['Entidade', 'entidade', 'Nome', 'NOME'],
  'valor': ['Valor', 'valor', 'R$', 'Total'],
};

export const ocrService = {
  /**
   * Extract text from image using Tesseract OCR
   */
  async extractTextFromImage(imageData: Blob | File): Promise<OCRResult> {
    try {
      const worker = await Tesseract.createWorker();
      
      const { data } = await worker.recognize(imageData);
      
      const fullText = data.text;
      const confidence = (data.confidence || 0) / 100;
      
      const fieldMappings = this.extractFieldsFromText(fullText);
      
      await worker.terminate();
      
      return {
        fullText,
        confidence,
        fieldMappings,
      };
    } catch (error) {
      console.error('OCR Error:', error);
      throw new Error(`Falha na extração OCR: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  },

  /**
   * Convert PDF to images and extract text
   */
  async extractTextFromPDF(pdfFile: File): Promise<OCRResult> {
    try {
      // Use pdfjs-dist to extract text from PDF
      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
      
      let fullText = '';
      let totalConfidence = 0;
      const fieldMappings: Record<string, string> = {};

      // Extract from each page
      for (let pageNum = 1; pageNum <= Math.min(pdf.numPages, 5); pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => item.str)
          .join(' ');
        
        fullText += pageText + '\n';
        
        // Run OCR on this page for field extraction
        try {
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          const viewport = page.getViewport({ scale: 2 });
          canvas.width = viewport.width;
          canvas.height = viewport.height;
          
          if (context) {
            await page.render({ canvasContext: context, viewport }).promise;
            const pageOcrResult = await this.extractTextFromImage(
              await new Promise<Blob>((resolve) => canvas.toBlob(resolve, 'image/png'))
            );
            totalConfidence += pageOcrResult.confidence;
            Object.assign(fieldMappings, pageOcrResult.fieldMappings);
          }
        } catch (pageError) {
          console.warn('Error processing page:', pageError);
        }
      }

      return {
        fullText,
        confidence: totalConfidence / Math.min(pdf.numPages, 5),
        fieldMappings: { ...fieldMappings, ...this.extractFieldsFromText(fullText) },
      };
    } catch (error) {
      console.error('PDF Extraction Error:', error);
      throw new Error(`Falha na extração PDF: ${error instanceof Error ? error.message : 'Erro desconhecido'}`);
    }
  },

  /**
   * Extract structured fields from text using regex patterns
   */
  extractFieldsFromText(text: string): Record<string, string> {
    const fields: Record<string, string> = {};

    // Try contextual matching first
    for (const [fieldName, patterns] of Object.entries(contextualMappings)) {
      for (const pattern of patterns) {
        const regex = new RegExp(`${pattern}[:\\s]+([^\\n,;]+)`, 'i');
        const match = text.match(regex);
        if (match && match[1]) {
          fields[fieldName] = match[1].trim().substring(0, 100);
          break;
        }
      }
    }

    // Extract CPF
    const cpfMatch = text.match(/(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{2})/);
    if (cpfMatch) {
      fields['cpf'] = cpfMatch[0].replace(/[^\d]/g, '');
    }

    // Extract CNPJ
    const cnpjMatch = text.match(/(\d{2})[.\s-]?(\d{3})[.\s-]?(\d{3})[.\s-]?(\d{4})[.\s-]?(\d{2})/);
    if (cnpjMatch) {
      fields['cnpj'] = cnpjMatch[0].replace(/[^\d]/g, '');
    }

    // Extract dates (DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD)
    const dateMatch = text.match(/(\d{2})[\/\-](\d{2})[\/\-](\d{4})/);
    if (dateMatch) {
      fields['data'] = dateMatch[0];
    }

    // Extract monetary values
    const valorMatch = text.match(/R?\s?\$?\s?([\d.]+,?\d{2})/);
    if (valorMatch) {
      fields['valor'] = valorMatch[1];
    }

    // Extract numbers (for various numeric fields)
    const numbersMatch = text.match(/\b(\d+)\b/g);
    if (numbersMatch && numbersMatch.length > 0) {
      fields['numeros_encontrados'] = numbersMatch.slice(0, 5).join(', ');
    }

    return fields;
  },

  /**
   * Map extracted fields to AUDESP document fields
   */
  mapFieldsToDocument(extracted: Record<string, string>, documentType: string): Record<string, any> {
    const mappings: Record<string, Record<string, string>> = {
      empregado: {
        'cpf': 'cpf',
        'data_admissao': 'data_admissao',
        'data_demissao': 'data_demissao',
        'salario': 'salario_contratual',
      },
      contrato: {
        'nome': 'credor.nome',
        'valor': 'valor_montante',
        'numero': 'numero',
      },
      documento_fiscal: {
        'numero': 'numero',
        'nome': 'credor',
        'valor': 'valor_bruto',
        'data': 'data_emissao',
      },
      pagamento: {
        'valor': 'pagamento_valor',
        'data': 'pagamento_data',
        'numero': 'identificacao_documento_fiscal',
      },
      saldo: {
        'banco': 'banco',
        'agencia': 'agencia',
        'conta': 'conta',
        'valor': 'valor',
        'data': 'data_saldo',
      },
    };

    const documentMappings = mappings[documentType] || {};
    const result: Record<string, any> = {};

    for (const [extractedField, audespField] of Object.entries(documentMappings)) {
      if (extracted[extractedField]) {
        result[audespField] = extracted[extractedField];
      }
    }

    return result;
  },
};
