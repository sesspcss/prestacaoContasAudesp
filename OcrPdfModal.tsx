
import React, { useState } from 'react';
import Tesseract from 'tesseract.js';
import { GlobalWorkerOptions } from 'pdfjs-dist/build/pdf';
// @ts-ignore
import workerSrc from 'pdfjs-dist/build/pdf.worker.js?url';
GlobalWorkerOptions.workerSrc = workerSrc;

export const OcrPdfModal = ({ open, onClose, onApply }) => {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');
  const [json, setJson] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFile = async (e) => {
    setError('');
    setText('');
    setJson(null);
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setLoading(true);
    try {
      // PDF para imagem (primeira página)
      const reader = new FileReader();
      reader.onload = async function(ev) {
        const typedarray = new Uint8Array(ev.target.result);
        const pdf = await pdfjsLib.getDocument({ data: typedarray }).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        await page.render({ canvasContext: context, viewport }).promise;
        // OCR
        const { data: ocr } = await Tesseract.recognize(canvas, 'por', {
          logger: m => m.status === 'recognizing text' && setProgress(Math.round(m.progress * 100))
        });
        setText(ocr.text);
        // Simples heurística para JSON (pode ser aprimorada)
        let jsonResult = {};
        if (ocr.text) {
          // Exemplo: buscar campos típicos
          if (/CNPJ/i.test(ocr.text)) jsonResult.cnpj = (ocr.text.match(/\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/) || [])[0] || '';
          if (/Munic[ií]pio/i.test(ocr.text)) jsonResult.municipio = (ocr.text.match(/Munic[ií]pio:?\s*(\w+)/i) || [])[1] || '';
          // ...adicionar mais mapeamentos conforme o layout do PDF
        }
        setJson(jsonResult);
        setLoading(false);
      };
      reader.readAsArrayBuffer(f);
    } catch (err) {
      setError('Erro ao processar PDF/OCR: ' + (err.message || err));
      setLoading(false);
    }
  };

  return open ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl">×</button>
        <h2 className="text-2xl font-bold mb-4 text-[#7c3aed]">OCR PDF</h2>
        <input type="file" accept="application/pdf" onChange={handleFile} className="mb-4" />
        {loading && <div className="mb-2">Processando OCR... {progress}%</div>}
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-2">{error}</div>}
        {text && <textarea className="w-full h-32 border p-2 mb-2" value={text} readOnly />}
        {json && <>
          <div className="mb-2">JSON extraído:</div>
          <pre className="bg-gray-100 p-2 rounded text-xs max-h-32 overflow-auto">{JSON.stringify(json, null, 2)}</pre>
          <button className="bg-[#0066cc] text-white px-4 py-2 rounded font-bold mt-2" onClick={() => onApply(json)}>Preencher Formulário</button>
          <a className="ml-2 text-[#0066cc] underline" href={`data:application/json,${encodeURIComponent(JSON.stringify(json))}`} download="ocr.json">Baixar JSON</a>
        </>}
      </div>
    </div>
  ) : null;
};
