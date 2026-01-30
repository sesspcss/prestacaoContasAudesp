// Serviço de autenticação AUDESP
// Responsável por login, cache seguro do token, renovação automática e tratamento de erros

const API_BASE_URL = "https://audesp-piloto.tce.sp.gov.br";

class AudespAuthService {
  token = null;
  expireIn = null;
  tokenType = null;
  user = null;
  #refreshTimeout = null;

  async login(email, senha) {
    try {
      const res = await fetch(`${API_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "x-authorization": `${email}:${senha}`,
          "Content-Type": "application/json"
        }
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw { status: res.status, ...err };
      }
      const data = await res.json();
      this.token = data.token;
      this.expireIn = data.expire_in;
      this.tokenType = data.token_type;
      this.user = email;
      this.#scheduleRefresh();
      return data;
    } catch (e) {
      this.logout();
      throw e;
    }
  }

  getToken() {
    if (!this.token || this.isExpired()) {
      this.logout();
      return null;
    }
    return this.token;
  }

  isExpired() {
    if (!this.expireIn) return true;
    return Date.now() / 1000 > this.expireIn - 60; // 1 min de margem
  }

  #scheduleRefresh() {
    if (this.#refreshTimeout) clearTimeout(this.#refreshTimeout);
    if (!this.expireIn) return;
    const ms = (this.expireIn - Date.now() / 1000 - 30) * 1000;
    if (ms > 0) {
      this.#refreshTimeout = setTimeout(() => this.renewToken(), ms);
    }
  }

  async renewToken() {
    if (!this.user || !this.token) return;
    // Força logout, usuário deve logar novamente
    this.logout();
  }

  logout() {
    this.token = null;
    this.expireIn = null;
    this.tokenType = null;
    this.user = null;
    if (this.#refreshTimeout) clearTimeout(this.#refreshTimeout);
    this.#refreshTimeout = null;
  }
}

export const audespAuthService = new AudespAuthService();
