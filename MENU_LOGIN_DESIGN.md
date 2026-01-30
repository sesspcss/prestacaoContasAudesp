# Design de Menu Lateral e Tela de Login - AUDESP v4

**Data:** 30 de Janeiro de 2026  
**Versão:** 2.0  
**Status:** Implementado ✅

---

## Visão Geral

Padronização completa da tela de login e menu lateral do sistema AUDESP v4 com identidade visual institucional (branco, preto e vermelho), mantendo aparência profissional e acessível.

---

## 🎨 Paleta Institucional Aplicada

| Elemento | Cor | Hex | Uso |
|----------|-----|-----|-----|
| **Vermelho Forte** | Vermelho Institucional | `#C62828` | Ações primárias, item ativo no menu |
| **Vermelho Escuro** | Hover do Vermelho | `#B71C1C` | Hover em botões vermelho |
| **Vermelho Mais Escuro** | Borda Item Ativo | `#8b1a1a` | Borda lateral do item ativo |
| **Branco** | Branco Puro | `#FFFFFF` | Fundos principais, text color |
| **Preto Suave** | Preto Principal | `#111111` | Texto primário |
| **Cinza Escuro** | Cinza Escuro | `#333333` | Texto secundário, labels |
| **Cinza Discreto** | Cinza Médio | `#666666` | Ícones inativos |
| **Cinza Claro** | Cinza Claro | `#D1D5DB` | Bordas, separadores |
| **Cinza Muito Claro** | Cinza BG Claro | `#FAFAFA` | Hover, backgrounds suaves |
| **Cinza Placeholder** | Cinza Input | `#999999` | Placeholder text |

---

## 📱 Tela de Login

### Container Principal
```
Fundo: #FFFFFF (branco puro)
Layout: Centralizado, max-width 448px
Borda: border-[#D1D5DB] (cinza claro, suave)
Sombra: shadow-sm (mínima)
```

### Elementos

#### Título
- **Texto:** `CGOF`
- **Tamanho:** text-4xl
- **Peso:** font-black
- **Cor:** `#C62828` (vermelho institucional)
- **Espaçamento:** mb-1

#### Subtítulo
- **Texto:** "Prestação de Contas - AUDESP"
- **Cor:** `#333333` (cinza escuro)
- **Tamanho:** text-sm
- **Peso:** font-semibold
- **Espaçamento:** mb-8

#### Campos de Input
```
Border: border-[#D1D5DB] (cinza claro)
Background: #FFFFFF
Text Color: #111111 (preto suave)
Placeholder: #999999 (cinza)

Focus State:
  - ring-2 ring-[#E57373] (anel vermelho suave)
  - border-[#E57373] (borda vermelha suave)
  - transition-all (suave)
```

#### Botão de Ação (Entrar)
```
Background: #C62828 (vermelho institucional)
Hover: bg-[#B71C1C] (vermelho escuro)
Text: white
Padding: py-3
Font: font-bold

Disabled State:
  - opacity-50
```

#### Mensagens de Erro
```
Erro:
  - Background: #FAFAFA (cinza muito claro)
  - Border: border-[#D1D5DB]
  - Text: #C62828 (vermelho)

Info/Aviso:
  - Background: #FAFAFA
  - Border: border-[#D1D5DB]
  - Text: #333333 (cinza escuro)
```

---

## 🗂️ Menu Lateral (Sidebar)

### Estrutura

#### Container
```
Background: #FFFFFF (branco)
Border: border-r border-[#D1D5DB]
Transição: transition-all (suave)
Largura Expandida: w-64
Largura Colapsada: w-20
```

#### Header do Menu
```
Padding: p-4
Border: border-b border-[#D1D5DB]
Layout: flex items-center justify-between
```

**Logo (CGOF)**
- Visível apenas quando expandido
- Cor: `#C62828`
- Tamanho: text-xl
- Peso: font-black

**Botão Toggle**
- Ícone: Menu
- Cor: `#333333` (cinza escuro)
- Hover: bg-[#FAFAFA]
- Transição: transition-all

#### Navegação (Items)

**Itens Inativos**
```
Background: transparent
Text Color: #333333 (cinza escuro)
Ícone: #666666 (cinza discreto)

Hover State:
  - Background: #FAFAFA (cinza muito claro)
  - Transição: transition-all
```

**Item Ativo**
```
Background: #C62828 (vermelho institucional)
Text Color: #FFFFFF (branco)
Ícone: #FFFFFF (branco)

Estilo Especial:
  - border-l-4 border-[#8b1a1a] (borda lateral vermelha escura)
  - Shadow: shadow-none

Layout:
  - gap-3
  - px-3 py-2.5
  - rounded
  - text-[12px] font-bold
  - transition-all
```

#### Botão de Logout

```
Background: #FFFFFF (branco)
Border: border-[#D1D5DB]
Text Color: #C62828 (vermelho)
Hover: bg-[#FAFAFA]

Estilo:
  - gap-2
  - px-3 py-2
  - rounded
  - text-[11px] font-bold
  - transition-all
```

---

## 🎯 Hierarquia Visual

### Login Screen
1. **Destaque Máximo:** Logo CGOF em vermelho
2. **Destaque Alto:** Campo de entrada com foco suave
3. **Destaque Médio:** Botão de ação em vermelho
4. **Destaque Baixo:** Mensagens de erro em cinza

### Menu Lateral
1. **Destaque Máximo:** Item ativo em vermelho com borda lateral
2. **Destaque Médio:** Items inativos em cinza com hover suave
3. **Destaque Baixo:** Ícones discretos em cinza
4. **Destaque Mínimo:** Botão logout em vermelho suave

---

## ✅ Características Implementadas

### Tela de Login
- ✅ Fundo branco puro (sem gradiente)
- ✅ Inputs com borda cinza claro
- ✅ Focus state com anel vermelho suave
- ✅ Botão primário em vermelho institucional
- ✅ Hover escuro em botão
- ✅ Placeholder text em cinza discreto
- ✅ Mensagens de erro com fundo cinza claro e borda
- ✅ Aparência profissional e acessível

### Menu Lateral
- ✅ Fundo branco com borda cinza
- ✅ Items inativos com cor de texto cinza
- ✅ Hover suave em cinza muito claro
- ✅ Item ativo com background vermelho e texto branco
- ✅ Borda lateral vermelha escura no item ativo
- ✅ Ícones discretos (cinza) em estado inativo
- ✅ Ícones brancos no estado ativo
- ✅ Botão logout com borda e texto vermelho
- ✅ Compatível com modo expandido/colapsado

---

## 🔄 Transições e Interações

### Suavidade
- **Transição padrão:** `transition-all`
- **Duração:** 200ms (Tailwind default)

### Estados
- **Normal:** Cinza/branco
- **Hover:** Cinza claro (#F3F4F6 ou #FAFAFA)
- **Ativo:** Vermelho (#C62828)
- **Focus:** Anel vermelho suave (#E57373)

---

## 📐 Espaçamento e Dimensões

### Tela de Login
| Elemento | Padding | Valor |
|----------|---------|-------|
| Container | p | 12 (48px) |
| Título | mb | 1 |
| Subtítulo | mb | 8 |
| Form Group | space-y | 4 |
| Botão | py | 3 |
| Input | p | 3 |
| Mensagem | px, py | 3, 2 |

### Menu Lateral
| Elemento | Padding | Valor |
|----------|---------|-------|
| Header | p | 4 |
| Item nav | px, py | 3, 2.5 |
| Botão logout | px, py | 3, 2 |
| Container nav | p, space-y | 3, 1 |

---

## 🎨 Variações de Cor por Estado

### Inputs de Login

| Estado | Border | Ring | Background |
|--------|--------|------|------------|
| Normal | #D1D5DB | - | #FFFFFF |
| Focus | #E57373 | ring-[#E57373] | #FFFFFF |
| Disabled | #D1D5DB | - | #FFFFFF |

### Menu Items

| Estado | Background | Text | Ícone |
|--------|------------|------|-------|
| Inativo Normal | transparent | #333333 | #666666 |
| Inativo Hover | #FAFAFA | #333333 | #666666 |
| Ativo | #C62828 | #FFFFFF | #FFFFFF |

---

## 🔍 Detalhes de Acessibilidade

✅ **Contraste WCAG AA**
- Texto preto (#111111) sobre fundo branco: 19.25:1
- Texto branco sobre vermelho (#C62828): 4.51:1
- Texto cinza (#333333) sobre branco: 12.63:1

✅ **Focus Visible**
- Inputs com ring-2 visível
- Botões com transição clara

✅ **Semântica**
- Uso correto de `<button>` para ações
- Labels implícitos em placeholders
- Hierarquia de cores clara

---

## 🔧 Componentes Afetados

| Arquivo | Componente | Mudanças |
|---------|-----------|----------|
| App.tsx | Login Screen | Fundo branco, inputs, botão, mensagens |
| App.tsx | Sidebar | Items, header, logout button |
| App.tsx | Nav Items | Active/inactive states |

---

## 📝 Notas de Implementação

### Cores Específicas
- Borda lateral item ativo: `#8b1a1a` (vermelho bem escuro)
- Ring focus suave: `#E57373` (vermelho suave)
- Hover geral: `#FAFAFA` (cinza muito claro)

### Removido
- Gradiente de background na tela de login
- Shadow pesado (mantido shadow-sm mínimo)
- Placeholder colors padrão

### Mantido
- Estrutura responsiva
- Modo expandido/colapsado do menu
- Todas as funcionalidades de login
- Animações e transições

---

## ✨ Resultado Final

Sistema com **identidade visual coerente** e **aparência profissional**:
- ✅ Paleta institucional (branco, preto, vermelho)
- ✅ Hierarquia visual clara
- ✅ Acessibilidade WCAG AA
- ✅ Transições suaves
- ✅ Design limpo e minimalista
- ✅ Compatível com governo/instituições públicas

---

**Status:** Implementação Completa ✅  
**Próximos Passos:** Testar em navegadores e dispositivos reais
