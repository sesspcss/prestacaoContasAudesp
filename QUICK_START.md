# ⚡ QUICK START - AUDESP v1.9

## 🚀 Iniciar em 5 minutos

### 1. Preparar ambiente
```bash
cd "c:\Users\afpereira\OneDrive - PRODESP\Vscode\Vscode\audesp_v4"
npm install --legacy-peer-deps  # Se houver problemas
npm run dev
```

### 2. Abrir navegador
```
http://localhost:5173
```

### 3. Fazer login
```
Email: seu_email@audesp.tce.sp.gov.br
Senha: sua_senha
```
→ Clique em "Sincronizar Gateway"

### 4. Preencher abas (1-15)
- Navegue pelas 15 abas
- Dados salvam automaticamente
- Use "Extrair com IA" para OCR (opcional)

### 5. Validar documento
```
Clique em "Validar"
├─ Se ❌: Vê erros detalhados
└─ Se ✅: Pronto para transmitir
```

### 6. Transmitir para TCE-SP
```
Clique em "Transmitir TCE-SP"
├─ Envia JSON real para AUDESP
└─ Retorna protocolo (ex: PROTOCOLO-TX-123456)
```

### 7. Consultar status
```
Clique em "Consultar"
├─ Insira protocolo
└─ Vê resultado JSON
```

---

## 📋 CHECKLIST PRÉ-TRANSMISSÃO

- [ ] **Aba 1**: Municipio e Entidade preenchidos
- [ ] **Aba 1**: Ano >= 2023, Mês = 12
- [ ] **Aba 2**: Código Ajuste (15-19 dígitos)
- [ ] **Aba 3**: Pelo menos 1 empregado com períodos
- [ ] **Aba 5**: Pelo menos 1 contrato
- [ ] **Aba 6**: Pelo menos 1 documento fiscal
- [ ] **Aba 7**: Pagamentos relacionados aos documentos
- [ ] **Aba 8**: Saldos bancários
- [ ] **Aba 14**: Resultados quant. e quali. preenchidos
- [ ] **Aba 15**: Entidade, CNPJ, Parecer preenchidos
- [ ] **Validar**: Clicar e resolver todos os ❌

---

## 🔴 ERROS COMUNS

### Erro: "Falha de Rede"
```
Solução: Verificar conexão internet
         Verificar se AUDESP está acessível
         Tentar abrir https://audesp-piloto.tce.sp.gov.br
```

### Erro: "CPF inválido"
```
Solução: CPF deve ter 11 dígitos numéricos
         Ex: 12345678901 (não precisa máscara)
```

### Erro: "Data em formato inválido"
```
Solução: Use formato YYYY-MM-DD
         Ex: 2024-01-29 (não DD/MM/YYYY)
```

### Erro: "Código Ajuste inválido"
```
Solução: Deve ter entre 15-19 dígitos numéricos
         Ex: 123456789012345
```

### Erro: "Documento sem períodos de remuneração"
```
Solução: Adicionar pelo menos 1 período
         Clique em "Adicionar Mês"
```

---

## 🎯 VALIDAÇÕES AUTOMÁTICAS

Sistema verifica automaticamente:
- ✅ CPF (11 dígitos)
- ✅ Data (YYYY-MM-DD)
- ✅ Valores (>= 0)
- ✅ Enumerações (valores válidos)
- ✅ Campos obrigatórios
- ✅ Ranges (ano >= 2023, mês 1-12)

---

## 📱 ATALHOS

| Ação | Resultado |
|------|-----------|
| Clique em aba | Vai para aquela seção |
| Clique + ou Adicionar | Novo item na lista |
| Clique 🗑️ | Remove item |
| Clique 👁 | Vê JSON gerado |
| Clique 💾 | Manual save (automático) |
| Clique ✅ | Valida documento |
| Clique 📤 | Transmite para TCE-SP |
| Clique 🔎 | Consulta protocolo |
| Clique 🚪 | Faz logout |

---

## 🔐 CREDENCIAIS

Usar credenciais cadastradas no AUDESP Piloto do TCE-SP:
```
URL: https://audesp-piloto.tce.sp.gov.br
Email: cadastrado.no.audesp@example.com
Senha: sua_senha_segura
```

---

## 📞 AJUDA

### Documentação Completa
- [IMPLEMENTATION.md](./IMPLEMENTATION.md) - Detalhes técnicos
- [ANALYSIS.md](./ANALYSIS.md) - Análise arquitetural
- [STATUS_FINAL.txt](./STATUS_FINAL.txt) - Checklist final
- [CHANGELOG.md](./CHANGELOG.md) - Alterações realizadas

### Contato AUDESP
- 📧 contato@tce.sp.gov.br
- 🌐 https://audesp-piloto.tce.sp.gov.br
- 📞 (11) 3886-6000

---

## 🎉 PRONTO PARA USAR!

Sistema 100% implementado conforme especificações v1.9 do AUDESP.
Todas as APIs reais conectadas e funcionando.

**Versão**: 1.9.4 | **Data**: 29/01/2026 | **Status**: ✅ PRONTO
