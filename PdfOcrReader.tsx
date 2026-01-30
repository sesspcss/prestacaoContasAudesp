import React, { useState, useRef, useEffect } from 'react';
import { X, FileText, Loader, AlertCircle, Minus, GripVertical } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
import Tesseract from 'tesseract.js';

interface PdfOcrReaderProps {
  open: boolean;
  onClose: () => void;
}

export const PdfOcrReader: React.FC<PdfOcrReaderProps> = ({ open, onClose }) => {
  const [file, setFile] = useState<File | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [recognizing, setRecognizing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [extractedText, setExtractedText] = useState('');
  const [minimized, setMinimized] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 20 });
  const [size, setSize] = useState({ width: 600, height: 500 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const displayCanvasRef = useRef<HTMLCanvasElement>(null);
  const pdfDocRef = useRef<any>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Configurar o worker do PDF.js
  useEffect(() => {
    if (pdfjsLib) {
      try {
        GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
      } catch {
        // Fallback silencioso
        console.warn('PDF.js worker não configurado');
      }
    }
  }, []);

  // Handle mouse down para iniciar drag
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, input')) return;
    
    setIsDragging(true);
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    });
  };

  // Handle mouse move para mover modal
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  // Handle mouse down para iniciar redimensionamento
  const handleResizeStart = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: size.width,
      height: size.height
    });
  };

  // Handle mouse move para redimensionar modal
  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;

      setSize({
        width: Math.max(300, resizeStart.width + deltaX),
        height: Math.max(300, resizeStart.height + deltaY)
      });
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, resizeStart]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setError('');
    setFile(selectedFile);
    setLoading(true);
    setExtractedText('');
    setProgress(0);

    try {
      const fileReader = new FileReader();
      fileReader.onload = async (event) => {
        try {
          const arrayBuffer = event.target?.result as ArrayBuffer;
          if (!arrayBuffer) {
            throw new Error('Falha ao ler arquivo');
          }
          
          const typedArray = new Uint8Array(arrayBuffer);
          const pdfDoc = await pdfjsLib.getDocument({ data: typedArray }).promise;
          pdfDocRef.current = pdfDoc;
          setNumPages(pdfDoc.numPages);
          setCurrentPage(1);
          await renderAndOcr(1, pdfDoc);
          setLoading(false);
        } catch (err: any) {
          console.error('Erro ao carregar PDF:', err);
          setError('Erro ao carregar PDF: ' + (err?.message || 'Erro desconhecido'));
          setLoading(false);
          setFile(null);
        }
      };
      fileReader.onerror = () => {
        setError('Erro ao ler arquivo');
        setLoading(false);
        setFile(null);
      };
      fileReader.readAsArrayBuffer(selectedFile);
    } catch (err: any) {
      console.error('Erro geral:', err);
      setError('Erro: ' + (err?.message || 'Erro desconhecido'));
      setLoading(false);
      setFile(null);
    }
  };

  const renderAndOcr = async (pageNum: number, pdfDoc: any) => {
    try {
      setRecognizing(true);
      setProgress(0);
      setError('');

      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: 2 });
      const canvas = canvasRef.current;
      if (!canvas) {
        throw new Error('Canvas OCR não disponível');
      }

      const context = canvas.getContext('2d');
      if (!context) {
        throw new Error('Context 2D OCR não disponível');
      }

      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Renderizar no canvas OCR
      await page.render({ canvasContext: context, viewport }).promise;

      // Também renderizar no canvas de exibição se disponível
      const displayCanvas = displayCanvasRef.current;
      if (displayCanvas) {
        const displayContext = displayCanvas.getContext('2d');
        if (displayContext) {
          displayCanvas.width = viewport.width;
          displayCanvas.height = viewport.height;
          await page.render({ canvasContext: displayContext, viewport }).promise;
        }
      }

      // OCR com Tesseract
      const { data } = await Tesseract.recognize(canvas, 'por', {
        logger: (m: any) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
          }
        }
      });

      setExtractedText(data.text || '');
      setRecognizing(false);
    } catch (err: any) {
      console.error('Erro OCR:', err);
      setError('Erro ao processar PDF: ' + (err?.message || 'Erro desconhecido'));
      setRecognizing(false);
    }
  };

  const handlePreviousPage = async () => {
    if (currentPage > 1 && pdfDocRef.current) {
      const newPage = currentPage - 1;
      setCurrentPage(newPage);
      await renderAndOcr(newPage, pdfDocRef.current);
    }
  };

  const handleNextPage = async () => {
    if (currentPage < numPages && pdfDocRef.current) {
      const newPage = currentPage + 1;
      setCurrentPage(newPage);
      await renderAndOcr(newPage, pdfDocRef.current);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 pointer-events-none">
      {/* Canvas oculto para processar PDF - sempre no DOM */}
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Modal arrastável */}
      <div
        ref={modalRef}
        className={`pointer-events-auto bg-white rounded-lg shadow-2xl transition-all duration-200 flex flex-col fixed`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: `${size.width}px`,
          height: minimized ? 'auto' : `${size.height}px`,
          maxHeight: '90vh'
        }}
      >
        {/* Header - Arrastável */}
        <div
          className="flex justify-between items-center p-4 border-b bg-white rounded-t-lg cursor-move select-none hover:bg-gray-50 transition-colors"
          onMouseDown={handleMouseDown}
        >
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-orange-600" />
            <h2 className="font-bold text-gray-800">Leitor PDF com OCR (Arraste para mover)</h2>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setMinimized(!minimized)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title={minimized ? 'Restaurar' : 'Minimizar'}
            >
              <Minus className="w-5 h-5 text-gray-600" />
            </button>
            <button 
              onClick={onClose} 
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Fechar"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Content - Hidden when minimized */}
        {!minimized && (
          <div className="flex flex-1 overflow-hidden">
          {/* Left - PDF */}
          <div className="flex-1 bg-gray-100 p-4 flex flex-col">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Erro ao carregar PDF</p>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {!file ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 flex items-center gap-2"
                >
                  <FileText className="w-5 h-5" />
                  Carregar PDF
                </button>
              </div>
            ) : (
              <>
                {loading && (
                  <div className="flex-1 flex flex-col items-center justify-center gap-4">
                    <Loader className="w-12 h-12 text-orange-600 animate-spin" />
                    <p className="text-gray-600 font-semibold">Carregando PDF...</p>
                  </div>
                )}

                {!loading && (
                  <>
                    <div className="flex-1 bg-white rounded border overflow-auto flex items-center justify-center p-2">
                      <canvas 
                        ref={displayCanvasRef} 
                        className="max-w-full max-h-full"
                        style={{ display: file ? 'block' : 'none' }}
                      />
                    </div>

                    {recognizing && (
                      <div className="mt-2 text-center">
                        <p className="text-sm text-gray-600 mb-1">Reconhecendo texto... {progress}%</p>
                        <div className="w-full bg-gray-200 rounded h-2">
                          <div
                            className="bg-orange-600 h-2 rounded transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {!recognizing && numPages > 0 && (
                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={handlePreviousPage}
                          disabled={currentPage === 1}
                          className="px-3 py-1 bg-gray-300 rounded text-sm disabled:opacity-50 hover:bg-gray-400"
                        >
                          ← Anterior
                        </button>
                        <span className="text-sm text-gray-600 px-2 py-1">
                          {currentPage} de {numPages}
                        </span>
                        <button
                          onClick={handleNextPage}
                          disabled={currentPage === numPages}
                          className="px-3 py-1 bg-gray-300 rounded text-sm disabled:opacity-50 hover:bg-gray-400"
                        >
                          Próxima →
                        </button>
                        <button
                          onClick={() => {
                            setFile(null);
                            setExtractedText('');
                            setNumPages(0);
                            setCurrentPage(1);
                            setError('');
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="px-3 py-1 bg-gray-300 rounded text-sm ml-auto hover:bg-gray-400"
                        >
                          Outro PDF
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>

          {/* Right - Text */}
          <div className="w-96 bg-gray-50 border-l p-4 flex flex-col">
            <h3 className="font-bold text-gray-800 mb-2">📝 Texto (selecione e copie)</h3>
            <div className="flex-1 bg-white border rounded p-3 overflow-auto font-mono text-xs text-gray-700 whitespace-pre-wrap break-words">
              {extractedText || 'Carregue um PDF e aguarde o reconhecimento...'}
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              ℹ️ Selecione o texto, copie (Ctrl+C) e cole nos campos (Ctrl+V)
            </p>
          </div>
        </div>
        )}

        {/* Minimized State - Show only text panel */}
        {minimized && (
          <div className="p-4 flex flex-col max-h-96">
            <h3 className="font-bold text-gray-800 mb-2 text-sm">📝 Texto extraído</h3>
            <div className="flex-1 bg-white border rounded p-3 overflow-auto font-mono text-xs text-gray-700 whitespace-pre-wrap break-words max-h-64">
              {extractedText || 'Nenhum texto extraído ainda...'}
            </div>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => setMinimized(false)}
                className="px-3 py-1 bg-blue-600 text-white rounded text-xs font-bold hover:bg-blue-700 flex-1"
              >
                Ver PDF
              </button>
              <button
                onClick={() => {
                  setFile(null);
                  setExtractedText('');
                  setNumPages(0);
                  setCurrentPage(1);
                  setError('');
                  setMinimized(false);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="px-3 py-1 bg-orange-600 text-white rounded text-xs font-bold hover:bg-orange-700 flex-1"
              >
                Novo PDF
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              💡 Selecione e copie (Ctrl+C) o texto, depois cole nos campos (Ctrl+V)
            </p>
          </div>
        )}

        {/* Handle de redimensionamento */}
        {!minimized && (
          <div
            onMouseDown={handleResizeStart}
            className="absolute bottom-0 right-0 w-6 h-6 bg-orange-500 rounded-tl-lg cursor-se-resize hover:bg-orange-600 transition-colors flex items-center justify-center"
            title="Arraste para redimensionar"
          >
            <GripVertical className="w-4 h-4 text-white transform rotate-45" />
          </div>
        )}
      </div>
    </div>
  );
};

export default PdfOcrReader;
