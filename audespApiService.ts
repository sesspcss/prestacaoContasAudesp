// Serviço principal de integração AUDESP
// Responsável por transmissão, consulta, validação, logging e tratamento de erros
import { audespAuthService } from "./audespAuthService";

const API_BASE_URL = "https://audesp-piloto.tce.sp.gov.br";

export class AudespApiService {
  async enviarPrestacaoContas(documentoJSON) {
    const token = audespAuthService.getToken();
    if (!token) throw new Error("Token inválido ou expirado. Faça login novamente.");
    // Validação local do JSON (implementar schema depois)
    if (!documentoJSON || typeof documentoJSON !== "string") {
      throw new Error("Documento JSON inválido.");
    }
    const formData = new FormData();
    formData.append("documentoJSON", documentoJSON);
    const res = await fetch(`${API_BASE_URL}/f5/enviar-prestacao-contas-convenio`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw { status: res.status, ...err };
    }
    const data = await res.json();
    // Logging (implementar registro depois)
    return data;
  }

  async consultarProtocolo(protocolo) {
    const token = audespAuthService.getToken();
    if (!token) throw new Error("Token inválido ou expirado. Faça login novamente.");
    const res = await fetch(`${API_BASE_URL}/f5/consulta/${protocolo}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw { status: res.status, ...err };
    }
    return await res.json();
  }
}

export const audespApiService = new AudespApiService();
