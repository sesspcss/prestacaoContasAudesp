import React, { useState, useRef } from 'react';
import { Upload, X, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { ocrService, OCRResult } from './ocrService';

interface OCRModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExtractedData: (data: Record<string, string>) => void;
  documentType?: string; // 'empregado', 'contrato', 'documento_fiscal', 'pagamento', 'saldo', etc.
}

export const OCRModal: React.FC<OCRModalProps> = ({
  isOpen,
  onClose,
  onExtractedData,
  documentType = 'generico',
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ocrResult, setOcrResult] = useState<OCRResult | null>(null);
  const [selectedFields, setSelectedFields] = useState<Record<string, boolean>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setError(null);
    setOcrResult(null);

    try {
      let result: OCRResult;

      if (file.type.startsWith('image/')) {
        result = await ocrService.extractTextFromImage(file);
      } else if (file.type === 'application/pdf') {
        result = await ocrService.extractTextFromPDF(file);
      } else {
        throw new Error('Tipo de arquivo não suportado. Use imagem ou PDF.');
      }

      setOcrResult(result);
      // Initialize all fields as selected
      const initialSelected: Record<string, boolean> = {};
      Object.keys(result.fieldMappings).forEach((key) => {
        initialSelected[key] = true;
      });
      setSelectedFields(initialSelected);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erro ao processar arquivo'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!ocrResult) return;

    const selectedData: Record<string, string> = {};
    Object.entries(ocrResult.fieldMappings).forEach(([key, value]) => {
      if (selectedFields[key]) {
        selectedData[key] = value;
      }
    });

    // Map to AUDESP document structure if documentType is specified
    const mappedData = documentType !== 'generico'
      ? ocrService.mapFieldsToDocument(selectedData, documentType)
      : selectedData;

    onExtractedData(mappedData);
    resetModal();
    onClose();
  };

  const resetModal = () => {
    setOcrResult(null);
    setSelectedFields({});
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#0066cc] text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Upload className="w-5 h-5" /> OCR - Extração de Dados
          </h2>
          <button
            onClick={() => {
              resetModal();
              onClose();
            }}
            className="hover:bg-[#0052a3] p-2 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {!ocrResult ? (
            <>
              {/* File Upload Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-[#0066cc] rounded-xl p-8 text-center cursor-pointer hover:bg-blue-50 transition"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  hidden
                  accept="image/*,.pdf"
                  onChange={handleFileSelect}
                />
                <Upload className="w-12 h-12 text-[#0066cc] mx-auto mb-2" />
                <p className="text-[14px] font-bold text-[#0f172a] mb-1">
                  Clique ou arraste uma imagem ou PDF
                </p>
                <p className="text-[12px] text-[#64748b]">
                  Suportados: JPG, PNG, PDF
                </p>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 text-[#0066cc] animate-spin mr-3" />
                  <p className="text-[14px] font-semibold text-[#64748b]">
                    Processando documento...
                  </p>
                </div>
              )}

              {/* Error State */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-red-900 text-[13px]">Erro</p>
                    <p className="text-[12px] text-red-700">{error}</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Results Display */}
              <div className="bg-[#f5f7fa] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <p className="font-bold text-[13px] text-[#0f172a]">
                    Extração concluída com{' '}
                    <span className="text-green-600">
                      {Math.round(ocrResult.confidence * 100)}% confiança
                    </span>
                  </p>
                </div>
                <div className="bg-white rounded p-3 max-h-40 overflow-y-auto border border-[#e2e8f0]">
                  <p className="text-[11px] text-[#64748b] font-mono whitespace-pre-wrap">
                    {ocrResult.fullText.substring(0, 500)}
                    {ocrResult.fullText.length > 500 ? '...' : ''}
                  </p>
                </div>
              </div>

              {/* Field Selection */}
              <div>
                <label className="block text-[12px] font-bold text-[#0f172a] mb-3">
                  Campos Extraídos ({Object.keys(ocrResult.fieldMappings).length})
                </label>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {Object.entries(ocrResult.fieldMappings).map(([key, value]) => (
                    <label
                      key={key}
                      className="flex items-start gap-3 p-2 hover:bg-[#f5f7fa] rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedFields[key] || false}
                        onChange={(e) =>
                          setSelectedFields((prev) => ({
                            ...prev,
                            [key]: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 rounded border-2 border-[#e2e8f0] accent-[#0066cc] mt-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[12px] font-bold text-[#0f172a]">
                          {key}
                        </p>
                        <p className="text-[11px] text-[#64748b] truncate">
                          {value}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Full Text Preview */}
              <details className="border border-[#e2e8f0] rounded-lg">
                <summary className="p-3 font-bold text-[12px] text-[#0f172a] cursor-pointer hover:bg-[#f5f7fa]">
                  Ver Texto Completo
                </summary>
                <div className="p-3 bg-[#f5f7fa] border-t border-[#e2e8f0] max-h-64 overflow-y-auto">
                  <pre className="text-[10px] text-[#64748b] font-mono">
                    {ocrResult.fullText}
                  </pre>
                </div>
              </details>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-[#f5f7fa] border-t border-[#e2e8f0] px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={() => {
              resetModal();
              onClose();
            }}
            className="px-4 py-2 rounded-lg border border-[#e2e8f0] text-[12px] font-bold text-[#0f172a] hover:bg-[#e2e8f0] transition"
          >
            Cancelar
          </button>
          {ocrResult && (
            <button
              onClick={handleConfirm}
              disabled={Object.values(selectedFields).every((v) => !v)}
              className="px-6 py-2 rounded-lg bg-[#0066cc] text-white text-[12px] font-bold hover:bg-[#0052a3] transition disabled:opacity-50"
            >
              Usar Dados
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OCRModal;
