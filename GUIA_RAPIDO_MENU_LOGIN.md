# Guia Rápido de Design - Menu e Login

## 🎨 Cores Principais Usadas

```
#C62828  ← Vermelho Forte (ações, item ativo)
#B71C1C  ← Vermelho Escuro (hover de botão vermelho)
#8b1a1a  ← Vermelho Muito Escuro (borda item ativo)
#111111  ← Preto Suave (texto principal)
#333333  ← Cinza Escuro (texto secundário)
#666666  ← Cinza Médio (ícones inativos)
#D1D5DB  ← Cinza Claro (bordas, separadores)
#FAFAFA  ← Cinza Muito Claro (hover, backgrounds suaves)
#E57373  ← Vermelho Suave (focus ring)
#FFFFFF  ← Branco (fundos, texto em vermelho)
```

---

## 📱 TELA DE LOGIN

### Layout Geral
```
┌─────────────────────────────────┐
│                                 │
│       Fundo Branco #FFFFFF      │
│                                 │
│    ┌──────────────────────────┐ │
│    │  Card Branco border      │ │
│    │  border-[#D1D5DB]        │ │
│    │  shadow-sm               │ │
│    │                          │ │
│    │     CGOF (Vermelho)      │ │
│    │  [#C62828]               │ │
│    │                          │ │
│    │  Prestação de Contas     │ │
│    │  [#333333]               │ │
│    │                          │ │
│    │  ┌────────────────────┐  │ │
│    │  │ E-mail             │  │ │
│    │  │ border-[#D1D5DB]   │  │ │
│    │  │ focus:border+ring  │  │ │
│    │  │ [#E57373]          │  │ │
│    │  └────────────────────┘  │ │
│    │                          │ │
│    │  ┌────────────────────┐  │ │
│    │  │ Senha              │  │ │
│    │  │ border-[#D1D5DB]   │  │ │
│    │  │ focus:border+ring  │  │ │
│    │  │ [#E57373]          │  │ │
│    │  └────────────────────┘  │ │
│    │                          │ │
│    │  ┌────────────────────┐  │ │
│    │  │ Entrar             │  │ │
│    │  │ bg-[#C62828]       │  │ │
│    │  │ hover:[#B71C1C]    │  │ │
│    │  │ text-white         │  │ │
│    │  └────────────────────┘  │ │
│    │                          │ │
│    │  ┌─ Mensagem de Erro ─┐  │ │
│    │  │ bg-[#FAFAFA]       │  │ │
│    │  │ text-[#C62828]     │  │ │
│    │  └────────────────────┘  │ │
│    │                          │ │
│    └──────────────────────────┘ │
│                                 │
└─────────────────────────────────┘
```

### Tailwind Classes
```
Login Screen Container:
  w-screen h-screen bg-white flex items-center justify-center p-4

Card:
  bg-white rounded border border-[#D1D5DB] shadow-sm p-12 max-w-md w-full

Inputs:
  border border-[#D1D5DB] p-3 rounded
  text-[14px] bg-white text-[#111111] placeholder-[#999999]
  focus:ring-2 focus:ring-[#E57373] focus:border-[#E57373]
  outline-none transition-all

Button Entrar:
  w-full bg-[#C62828] hover:bg-[#B71C1C] text-white
  font-bold py-3 rounded text-[14px]
  transition-all disabled:opacity-50
  flex items-center justify-center gap-2
```

---

## 📂 MENU LATERAL

### Layout Expandido (w-64)
```
┌────────────────────────────────┐
│ CGOF          [≡] Menu Toggle  │  ← Header
├────────────────────────────────┤
│ ► Tab 1      [Icon]            │  ← Item Inativo (hover: bg-[#FAFAFA])
│ ► Tab 2      [Icon]            │
│ █ Tab 3      [Icon] [Vermelho] │  ← Item Ativo (#C62828)
│   [Borda L]  Texto Branco      │     Borda L: #8b1a1a
│ ► Tab 4      [Icon]            │
│ ► Tab 5      [Icon]            │
│   ...                          │
├────────────────────────────────┤
│ [Log Out] [Vermelho Texto]     │  ← Logout Button
│ border-[#D1D5DB]               │
└────────────────────────────────┘
```

### Layout Colapsado (w-20)
```
┌──────────────┐
│ [≡]          │
├──────────────┤
│ [Icon] [Tab] │ (apenas ícone visível)
│ [Icon]       │
│ [Icon] [Red] │ (ativo em vermelho)
│ [Icon]       │
│  ...         │
├──────────────┤
│ [≡]          │
└──────────────┘
```

### Tailwind Classes

**Sidebar Container:**
```
bg-white border-r border-[#D1D5DB]
transition-all w-64 (ou w-20 colapsado)
shadow-none flex flex-col
```

**Header:**
```
p-4 border-b border-[#D1D5DB]
flex items-center justify-between

Logo (CGOF):
  font-black text-xl text-[#C62828]

Toggle Button:
  p-2 hover:bg-[#FAFAFA] rounded
  text-[#333333] transition-all
```

**Nav Items - Inativo:**
```
w-full flex items-center gap-3
px-3 py-2.5 rounded
transition-all text-[12px] font-bold

text-[#333333] hover:bg-[#FAFAFA]

Icon:
  w-4 h-4 shrink-0 text-[#666666]
```

**Nav Items - Ativo:**
```
w-full flex items-center gap-3
px-3 py-2.5 rounded
transition-all text-[12px] font-bold

bg-[#C62828] text-white
shadow-none
border-l-4 border-[#8b1a1a]

Icon:
  w-4 h-4 shrink-0 text-white
```

**Logout Button:**
```
m-3 w-full
flex items-center gap-2
bg-white text-[#C62828]
hover:bg-[#FAFAFA]
px-3 py-2 rounded
text-[11px] font-bold
transition-all
border border-[#D1D5DB]
```

---

## 🔄 Estados de Interação

### Inputs (Login)
| Estado | Border | Ring | BG |
|--------|--------|------|-----|
| Normal | #D1D5DB | - | #FFFFFF |
| Focus | #E57373 | ring-[#E57373] | #FFFFFF |
| Disabled | #D1D5DB | - | #FFFFFF opacity-50 |

### Menu Items
| Estado | BG | Text | Icon | Especial |
|--------|----|----|------|----------|
| Inativo | transparent | #333333 | #666666 | - |
| Inativo Hover | #FAFAFA | #333333 | #666666 | - |
| Ativo | #C62828 | white | white | border-l-4 border-[#8b1a1a] |

### Botões
| Estado | BG | Text | Hover |
|--------|----|----|-------|
| Entrar (Normal) | #C62828 | white | #B71C1C |
| Logout (Normal) | white | #C62828 | #FAFAFA |
| Logout (Hover) | #FAFAFA | #C62828 | - |

---

## 📏 Dimensões Principais

### Tela de Login
- Card max-width: 448px
- Card padding: 48px (p-12)
- Input padding: 12px (p-3)
- Botão padding: 12px 0 (py-3)
- Espaçamento form: 16px (space-y-4)

### Menu Lateral
- Expandido: 256px (w-64)
- Colapsado: 80px (w-20)
- Item padding: 12px 8px (px-3 py-2.5)
- Item icon: 16x16 (w-4 h-4)
- Header padding: 16px (p-4)

---

## ✨ Detalhes Especiais

1. **Borda Lateral Item Ativo**
   - Espessura: 4px (border-l-4)
   - Cor: #8b1a1a (vermelho bem escuro)
   - Apenas no item ativo
   - Não em hover

2. **Focus Ring**
   - Visível em inputs com ring-2
   - Cor: #E57373 (vermelho suave)
   - Combina com border color igual

3. **Hover Consistente**
   - Menu items: #FAFAFA (cinza muito claro)
   - Logout: #FAFAFA (cinza muito claro)
   - Botões vermelho: #B71C1C (vermelho escuro)

4. **Ícones**
   - Inativos: #666666 (cinza)
   - Ativos: white (branco)
   - Size: 16x16 (w-4 h-4)

5. **Transições**
   - Todas: transition-all
   - Duração padrão: 200ms
   - Easing: default

---

## 🎯 Checklist de Implementação

✅ Login Screen
- ✅ Fundo branco
- ✅ Card com borda cinza
- ✅ Logo vermelho
- ✅ Inputs com foco suave
- ✅ Botão vermelho com hover

✅ Menu Lateral
- ✅ Fundo branco
- ✅ Items inativos cinza
- ✅ Item ativo vermelho com borda
- ✅ Hover cinza claro
- ✅ Ícones discretos

✅ Acessibilidade
- ✅ Contraste WCAG AA
- ✅ Focus visible
- ✅ Transições suaves

---

## 🔗 Referências

- Cores Institucionais: PALETA_VISUAL_2026.md
- Design Geral: MENU_LOGIN_DESIGN.md
- Barra de Botões: Espaçamento px-4 py-2, w-4 h-4 para ícones
- Componentes: FieldComponent.tsx (referência de paleta)

---

**Última Atualização:** 30 de Janeiro de 2026  
**Versão:** 2.0
