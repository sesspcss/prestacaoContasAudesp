# 🎨 Paleta Visual Institucional 2026
## Formulário AUDESP - Identidade Visual Refinada

---

## 📋 Sumário Visual

✅ **Fundo**: Branco absoluto (#FFFFFF)  
✅ **Texto principal**: Preto suave (#111111)  
✅ **Texto secundário**: Cinza escuro (#333333)  
✅ **Bordas**: Cinza claro (#D1D5DB)  
✅ **Vermelho institucional**: #C62828 (forte), #E57373 (foco suave)  
✅ **Fundo seção leve**: #FAFAFA  

---

## 🎯 Aplicações por Componente

### Fundo
```
Geral: #FFFFFF (branco absoluto)
Seções: #FAFAFA (cinza muito leve)
```

### Texto
```
Principal (títulos, labels): #111111 (preto suave)
Secundário (descrições): #333333 (cinza escuro)
Conteúdo digitado: #111111 (preto suave)
```

### Bordas e Separadores
```
Input (borda padrão): #D1D5DB
Input (foco/ativo): #E57373 (anel suave)
Separadores (border-t): #D1D5DB
Lateral de títulos: #C62828 (borda esquerda 4px)
```

### Vermelho (Destaques Institucionais)
```
Asterisco obrigatório: #C62828
Borda lateral de títulos: #C62828
Botões primários: #C62828 (fundo)
Botões primários hover: #A01F1F (mais escuro)
Estado de foco input: #E57373 (anel 1px)
Links de ação: #C62828
```

### O que NÃO usar Vermelho
❌ Fundo de input  
❌ Texto longo  
❌ Label completo  
❌ Fundo de seção  

---

## 🧩 Padrões CSS Aplicados

### Inputs (FieldComponent.tsx)
```tsx
// Texto
className="text-[13px] bg-white text-[#111111]"

// Borda padrão
className="border border-[#D1D5DB]"

// Foco
className="focus:outline-none focus:border-[#E57373] focus:ring-1 focus:ring-[#E57373]"

// Checkbox/Radio
className="accent-[#C62828]"

// Label
className="text-[12px] font-bold text-[#333333]"

// Asterisco obrigatório
<span className="text-[#C62828] ml-1">*</span>
```

### Cards de Seção (App.tsx)
```tsx
className="bg-white border border-[#D1D5DB] p-5"
```

### Títulos com Borda Lateral
```tsx
// Principal (sm)
className="font-bold text-sm text-[#111111] border-l-4 border-[#C62828] pl-3 mb-4"

// Secundário (xs)
className="font-bold text-xs text-[#111111] border-l-4 border-[#C62828] pl-3 mb-3"
```

### Botões
```tsx
// Primário (Adicionar, Enviar)
className="flex items-center gap-2 px-3 py-2 bg-[#C62828] text-white rounded text-xs font-bold hover:bg-[#A01F1F] transition-all"

// Remover
className="text-[#C62828] hover:bg-[#FAFAFA] px-2 py-1 rounded text-xs font-bold"
```

### Modal (TransmitModal.tsx)
```tsx
// Título com borda lateral
className="text-2xl font-bold text-[#C62828] border-l-4 border-[#C62828] pl-3"

// Fundo modal
className="bg-white border border-[#D1D5DB]"

// Mensagem sucesso
className="bg-[#FAFAFA] text-[#2E7D32] p-4 rounded border border-[#D1D5DB]"

// Mensagem erro
className="bg-[#FAFAFA] text-[#C62828] p-4 rounded border border-[#D1D5DB]"
```

---

## ✨ Mudanças Implementadas

### 1. **FieldComponent.tsx**
- ✅ Labels: #333333 (cinza escuro)
- ✅ Asterisco: #C62828 (vermelho)
- ✅ Bordas input: #D1D5DB
- ✅ Foco: borda #E57373, anel #E57373 suave
- ✅ Multiselect checkbox: accent #C62828
- ✅ Remover rounded-lg → rounded (suave)

### 2. **App.tsx (15 tabs)**
- ✅ Todas as bordas: #e2e8f0 → #D1D5DB
- ✅ Todos os textos: #0f172a → #111111
- ✅ Vermelho: red-500 → #C62828
- ✅ Fundo hover: red-50/f0f4f8 → #FAFAFA
- ✅ Títulos: borda lateral #C62828 4px
- ✅ Sombras removidas (shadow-sm → shadow-none)
- ✅ Bordas suavizadas (rounded-lg → rounded)
- ✅ Botões: azul #0066cc → vermelho #C62828
- ✅ Hover botão: #005bb5 → #A01F1F (vermelho escuro)
- ✅ Foco input: #0066cc → #E57373 (vermelho suave)

### 3. **TransmitModal.tsx**
- ✅ Título: azul → vermelho #C62828 com borda lateral
- ✅ Bordas: cinza → #D1D5DB
- ✅ Texto: cinza → #333333 e #111111
- ✅ Sucesso: verde suave mantido, mas com fundo #FAFAFA
- ✅ Erro: vermelho #C62828, fundo #FAFAFA
- ✅ Links: azul → vermelho #C62828

---

## 🎭 Hierarquia Visual

```
FORTE (Destaque máximo)
├─ Títulos de seção (bold, #111111 + borda vermelho)
├─ Botão primário (bg-vermelho, hover mais escuro)
└─ Asterisco obrigatório (vermelho puro)

MÉDIO (Leitura)
├─ Label field (#333333)
├─ Conteúdo digitado (#111111)
└─ Borda input (#D1D5DB)

SUAVE (Contexto)
├─ Fundo seção (#FAFAFA)
├─ Hover input (anel #E57373)
└─ Texto descritivo (#666666)

MÍNIMO (Background)
└─ Fundo geral (#FFFFFF)
```

---

## 📐 Checklist de Validação Visual

### ✔️ Fundo
- [ ] Branco dominante (#FFFFFF)
- [ ] Sem cinza pesado de fundo
- [ ] Seções leves com #FAFAFA

### ✔️ Texto
- [ ] Labels em #333333
- [ ] Conteúdo em #111111
- [ ] Sem texto azul

### ✔️ Vermelho
- [ ] Asterisco de obrigatório
- [ ] Borda lateral de títulos
- [ ] Botão principal (Adicionar, Enviar)
- [ ] Estado foco input (#E57373)
- [ ] Sem vermelho em fundo input

### ✔️ Bordas
- [ ] Inputs: #D1D5DB
- [ ] Cards: #D1D5DB
- [ ] Suave (rounded, não rounded-lg)
- [ ] Sem sombra pesada

### ✔️ Acessibilidade
- [ ] Contraste texto 4.5:1 (WCAG AA)
- [ ] Foco claro com anel vermelho suave
- [ ] Asterisco com símbolo e cor
- [ ] Estado visual em todos os inputs

---

## 🚀 Resultado Final

**Aparência**: Sóbria, institucional, governamental  
**Paleta**: Branco, preto, vermelho (identidade oficial)  
**Acessibilidade**: WCAG AA em progresso  
**UX**: Hierarquia visual clara, foco evidente  
**Manutenção**: Cores reutilizáveis, padrões simples

---

*Atualizado: 30 de janeiro de 2026*  
*Versão: 4.0 - Paleta Institucional Refinada*
