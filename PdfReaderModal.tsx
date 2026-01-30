import React, { useState, useRef } from 'react';
import { X, FileText, Copy, Check, AlertCircle, Loader } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
import Tesseract from 'tesseract.js';
// @ts-ignore
import workerSrc from 'pdfjs-dist/build/pdf.worker.js?url';

GlobalWorkerOptions.workerSrc = workerSrc;

export const PdfReaderModal = ({ open, onClose }) => {
  const [file, setFile] = useState<File | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recognizing, setRecognizing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.type.includes('pdf')) {
      setError('Por favor, selecione um arquivo PDF válido');
      return;
    }

    setError('');
    setFile(selectedFile);
    setLoading(true);
    setExtractedText('');
    setProgress(0);

    try {
      const fileReader = new FileReader();
      fileReader.onload = async (event) => {
        try {
          const typedArray = new Uint8Array(event.target?.result as ArrayBuffer);
          const pdfDoc = await pdfjsLib.getDocument({ data: typedArray }).promise;
          pdfDocRef.current = pdfDoc;
          setNumPages(pdfDoc.numPages);
          setCurrentPage(1);
          await renderAndRecognizePage(1, pdfDoc);
          setLoading(false);
        } catch (err: any) {
          setError('Erro ao carregar o PDF: ' + (err.message || 'Erro desconhecido'));
          setLoading(false);
        }
      };
      fileReader.onerror = () => {
        setError('Erro ao ler o arquivo');
        setLoading(false);
      };
      fileReader.readAsArrayBuffer(selectedFile);
    } catch (err: any) {
      setError('Erro ao processar arquivo: ' + err.message);
      setLoading(false);
    }
  };

  const renderAndRecognizePage = async (pageNum: number, pdfDoc: any) => {
    try {
      setRecognizing(true);
      setProgress(0);
      
      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = canvasRef.current;
      if (!canvas) return;

      const context = canvas.getContext('2d');
      if (!context) return;

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({
        canvasContext: context,
        viewport
      }).promise;

      // OCR com Tesseract
      const { data } = await Tesseract.recognize(canvas, 'por', {
        logger: (m: any) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        }
      });

      setExtractedText(data.text);
      setRecognizing(false);
    } catch (err: any) {
      setError('Erro ao processar página: ' + err.message);
      setRecognizing(false);
    }
  };

  const handlePreviousPage = async () => {
    if (currentPage > 1 && pdfDocRef.current) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      await renderAndRecognizePage(newPage, pdfDocRef.current);
    }
  };

  const handleNextPage = async () => {
    if (currentPage < numPages && pdfDocRef.current) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      await renderAndRecognizePage(newPage, pdfDocRef.current);
    }
  };

  const handleCopyText = () => {
    if (extractedText) {
      navigator.clipboard.writeText(extractedText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-5/6 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-bold text-gray-800">
              Leitor de PDF com OCR
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Panel - PDF Viewer */}
          <div className="flex-1 flex flex-col bg-gray-100 p-4">
            {!file ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-bold"
                >
                  <FileText className="w-5 h-5" />
                  Carregar PDF
                </button>
                <p className="text-gray-500 mt-4 text-center text-sm">
                  Clique para selecionar um PDF
                </p>
              </div>
            ) : (
              <>
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4 flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-red-700">{error}</div>
                  </div>
                )}

                {(loading || recognizing) && (
                  <div className="flex items-center justify-center flex-1">
                    <div className="text-center">
                      <Loader className="w-8 h-8 text-orange-600 animate-spin mx-auto mb-2" />
                      <p className="text-gray-600 font-bold">
                        {loading ? 'Carregando PDF...' : 'Reconhecendo texto...'}
                      </p>
                      {recognizing && (
                        <div className="mt-3 w-48 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-orange-600 h-2 rounded-full transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}
                      {recognizing && <p className="text-xs text-gray-500 mt-2">{progress}%</p>}
                    </div>
                  </div>
                )}

                {!loading && !recognizing && numPages > 0 && (
                  <>
                    <div className="flex-1 flex items-center justify-center bg-white rounded-lg overflow-auto border border-gray-300">
                      <canvas
                        ref={canvasRef}
                        className="max-w-full max-h-full"
                      />
                    </div>

                    {/* Controls */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <button
                        onClick={handlePreviousPage}
                        disabled={currentPage === 1}
                        className="px-3 py-2 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 rounded-lg text-sm font-bold transition-colors"
                      >
                        ← Anterior
                      </button>
                      <span className="text-sm text-gray-600 font-bold">
                        Página {currentPage} de {numPages}
                      </span>
                      <button
                        onClick={handleNextPage}
                        disabled={currentPage === numPages}
                        className="px-3 py-2 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 rounded-lg text-sm font-bold transition-colors"
                      >
                        Próxima →
                      </button>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-bold transition-colors ml-auto"
                      >
                        Outro PDF
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Right Panel - Extracted Text */}
          <div className="w-96 border-l border-gray-200 p-4 bg-white flex flex-col">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              📝 Texto Extraído (OCR)
            </h3>

            {!extractedText ? (
              <div className="flex-1 flex items-center justify-center text-center text-gray-500 text-sm p-4 border-2 border-dashed border-gray-200 rounded-lg">
                Carregue um PDF para extrair o texto
              </div>
            ) : (
              <>
                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-lg p-3 mb-3 overflow-auto font-mono text-xs text-gray-700 whitespace-pre-wrap break-words">
                  {extractedText}
                </div>

                <button
                  onClick={handleCopyText}
                  className={`w-full px-3 py-2 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
                    copied
                      ? 'bg-green-100 text-green-700'
                      : 'bg-orange-600 text-white hover:bg-orange-700'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar Texto
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-500 mt-3 text-center">
                  Texto copiado! Cole no campo com Ctrl+V
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PdfReaderModal;
