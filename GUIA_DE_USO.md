╔══════════════════════════════════════════════════════════════════════════════╗
║                    GUIA DE USO - AUDESP v1.9.5                               ║
║              Sistema de Prestação de Contas de Convênio                       ║
╚══════════════════════════════════════════════════════════════════════════════╝


📍 ACESSO AO SISTEMA
═══════════════════════════════════════════════════════════════════════════════

Local:              http://localhost:3000
Ambiente:           Desenvolvimento (HMR ativo)
Navegador:          Chrome 120+, Firefox 120+, Safari 17+, Edge 120+


🔐 LOGIN
═══════════════════════════════════════════════════════════════════════════════

1. Abra http://localhost:3000 no navegador
2. Tela de login exibe:
   ├─ Campo: "Email / Login"
   ├─ Campo: "Senha"
   └─ Botão: "Autenticar"

3. Credenciais Necessárias:
   • Email:    [seu email AUDESP registrado]
   • Senha:    [sua senha AUDESP]

4. Sistema conecta ao servidor piloto:
   └─ https://audesp-piloto.tce.sp.gov.br/login

5. Token JWT armazenado em:
   └─ localStorage com chave 'audesp_token'


📋 PREENCHIMENTO DO FORMULÁRIO
═══════════════════════════════════════════════════════════════════════════════

Acesso às Abas:
│
├─ Lado Esquerdo: Lista de 15 abas
│  1. IDENTIFICAÇÃO
│  2. AJUSTE
│  3. EMPREGADOS
│  4. BENS
│  5. CONTRATOS
│  6. DOCUMENTOS
│  7. PAGAMENTOS
│  8. SALDOS
│  9. RECEITAS
│  10. AJUSTES SALDO
│  11. SERV. CEDIDOS
│  12. GLOSAS/DEV.
│  13. EMPENHOS
│  14. ATIVIDADES
│  └─ 15. PARECERES
│
└─ Clique em qualquer aba para acessar

Características de Preenchimento:

✅ Auto-Save
   └─ Rascunho é salvo automaticamente após cada mudança
   └─ Dados recuperados ao recarregar a página
   └─ Armazenado em localStorage com chave 'audesp_draft'

✅ Validação em Tempo Real
   └─ Campos obrigatórios marcados com *
   └─ Erros exibem ao clicar "Validar"

✅ Arrays Dinâmicos
   └─ Botão "+ Adicionar" para novos itens
   └─ Botão "✕" (trash) para remover itens
   └─ Reordenação não suportada (use add/remove)

✅ Sub-abas (quando aplicável)
   └─ Bens: 6 categorias
   └─ Receitas: 3 categorias
   └─ Ajustes: 4 categorias
   └─ Glosas: 3 categorias
   └─ Empenhos: 2 categorias
   └─ Pareceres: 4 sub-tabs


🔘 BOTÕES PRINCIPAIS
═══════════════════════════════════════════════════════════════════════════════

Topo da Tela:

[🔍 Importar JSON]
  └─ Carrega um arquivo JSON.
  └─ Restaura todos os campos
  └─ Útil para continuar rascunho anterior

[👁 JSON / Form]
  └─ Alterna visualização
  └─ JSON: Visualiza dados em formato JSON com syntax highlighting
  └─ Form: Volta ao formulário de preenchimento

[✅ Validar]
  └─ Executa validação completa do documento
  └─ Verifica todos os campos
  └─ Exibe erros no console (footer)
  └─ Não transmite (apenas valida)

[🔎 Consultar]
  └─ Abre modal para consulta de protocolo
  └─ Insira número do protocolo anterior
  └─ Retorna status de processamento

[📤 Transmitir]
  └─ Valida automaticamente
  └─ Rejeitará se houver erros
  └─ Envia JSON para servidor AUDESP
  └─ Retorna protocolo de transmissão
  └─ Armazena protocolo para consultas futuras

[🚪 Sair]
  └─ Faz logout
  └─ Remove token de localStorage
  └─ Rascunho é mantido para próximo login


📊 ÁREAS DO SISTEMA
═══════════════════════════════════════════════════════════════════════════════

1. SIDEBAR (Esquerda)
   ├─ Logo "AUDESP PRO"
   ├─ Lista de 15 abas
   ├─ Aba ativa destacada em azul
   └─ Botão ☰ para colapsar/expandir

2. HEADER (Topo)
   ├─ Nome da aba atual
   ├─ Botões de ação (Import, JSON, Validar, Consultar, Transmitir)
   └─ Botão de logout

3. MAIN (Centro)
   ├─ Formulário ou JSON viewer
   ├─ Campos organizados em grid responsivo
   ├─ Botões "+ Adicionar" por seção
   └─ Cards brancos para cada item

4. FOOTER (Rodapé)
   ├─ Console de Auditoria
   ├─ Logs de todas as operações
   ├─ Código timestamp + tipo + mensagem
   └─ Botão "Limpar" para esvaziar buffer


🔍 CONSOLE DE AUDITORIA (Footer)
═══════════════════════════════════════════════════════════════════════════════

Mostra todas as ações:

[HH:MM:SS] [INFO]     Operação iniciada
[HH:MM:SS] [SUCCESS]  Rascunho salvo automaticamente
[HH:MM:SS] [ERROR]    Campo X é obrigatório

Tipos de Log:
├─ INFO    (azul) - Ações informativas
├─ SUCCESS (verde) - Operações bem-sucedidas
└─ ERROR   (vermelho) - Erros e problemas

Máximo: 50 logs em memória
Limpeza: Clique "Limpar" ou atualize a página


✔️ FLUXO COMPLETO DE USO
═══════════════════════════════════════════════════════════════════════════════

Passo 1: AUTENTICAÇÃO
   └─ Login com credenciais AUDESP

Passo 2: PREENCHIMENTO (Opcional - para novo documento)
   ├─ Clique em cada aba
   ├─ Preencha os campos
   ├─ Adicione itens conforme necessário (+ Adicionar)
   └─ Auto-save acontece continuamente

Passo 3: VALIDAÇÃO (Recomendado)
   └─ Clique "Validar"
   └─ Verifique erros no console
   └─ Corrija os campos se necessário

Passo 4: TRANSMISSÃO
   └─ Clique "Transmitir TCE-SP"
   └─ Sistema valida automaticamente
   └─ Se OK: envia para servidor
   └─ Recebe protocolo de confirmação
   └─ Protocolo exibido no modal / console

Passo 5: CONSULTA (Opcional)
   └─ Clique "Consultar"
   └─ Cole número do protocolo
   └─ Clique "Buscar"
   └─ Retorna status do processamento

Passo 6: DOWNLOAD DE JSON (Opcional)
   ├─ Clique "JSON" para visualizar
   ├─ Copie e salve em arquivo
   └─ Use "Importar JSON" para carregar depois


⚠️ ERROS COMUNS
═══════════════════════════════════════════════════════════════════════════════

❌ "Credenciais inválidas"
   └─ Verifique email e senha AUDESP
   └─ Certifique-se que usuário existe no servidor piloto

❌ "Campo obrigatório faltando"
   └─ Clique "Validar" para saber exatamente qual campo
   └─ Preencha todos os campos marcados com *

❌ "Servidor indisponível"
   └─ Verifique conexão com internet
   └─ Servidor piloto pode estar em manutenção
   └─ Tente novamente em alguns minutos

❌ "JSON inválido"
   └─ Verifique formatação do arquivo importado
   └─ Deve ser JSON válido (sem comentários)

❌ "Erro de transmissão"
   └─ Valide o documento primeiro
   └─ Verifique se token expirou (faça login novamente)
   └─ Verifique se JSON contém campos extras (schema violado)


💾 SALVAMENTO E RECUPERAÇÃO
═══════════════════════════════════════════════════════════════════════════════

Auto-Save:
├─ Ativado automaticamente
├─ Salva após cada mudança
├─ Sem necessidade de botão "Salvar"
├─ Dados em localStorage (não servidor)
└─ Persiste entre sessões

Importar/Exportar:
├─ Clique "Importar" para carregar JSON
├─ Clique "JSON" para visualizar
├─ Copie o JSON e salve em arquivo
├─ Reimporte quando necessário
└─ Útil para compartilhar ou fazer backup

Limpeza:
├─ Recarregar página: Mantém rascunho
├─ Logout: Mantém rascunho
├─ Limpar localStorage: Perde rascunho
└─ Para limpar: localStorage.clear() no console


📱 RESPONSIVIDADE
═══════════════════════════════════════════════════════════════════════════════

Mobile (< 768px):
├─ Sidebar: Colapsável (ícones apenas)
├─ Botões: Em linha com wrap
├─ Formulário: 1 coluna
└─ Padding: Reduzido

Tablet (768px - 1024px):
├─ Sidebar: Expandido (70% do tempo)
├─ Botões: Alinhados
├─ Formulário: 2 colunas
└─ Padding: Equilibrado

Desktop (> 1024px):
├─ Sidebar: w-64 fixo
├─ Botões: Otimizados
├─ Formulário: 3-4 colunas
└─ Padding: Generoso


🎨 CORES UTILIZADAS
═══════════════════════════════════════════════════════════════════════════════

Ativa:       #0066cc (Azul)
Hover:       #0052a3 (Azul Escuro)
Sucesso:     #059669 (Verde)
Alerta:      #dc2626 (Vermelho)
Texto:       #0f172a (Azul Escuro)
Fundo:       #f5f7fa (Cinza Claro)


🔧 TROUBLESHOOTING
═══════════════════════════════════════════════════════════════════════════════

"Página em branco"
└─ Abra DevTools (F12)
└─ Procure por erros no console
└─ Recarregue a página
└─ Limpe cache do navegador (Ctrl+Shift+Delete)

"HMR não funciona"
└─ Verifique se dev server está rodando (npm run dev)
└─ Procure por erros no terminal
└─ Reinicie o servidor

"localStorage não funciona"
└─ Verifique se cookies estão habilitados
└─ Verifique modo incógnito (desativa localStorage)
└─ Verifique espaço disponível no disco

"Dados desapareceram"
└─ Verifique localStorage (DevTools > Application > Storage)
└─ Tente importar JSON anterior
└─ Contate administrador se persistir


📞 SUPORTE
═══════════════════════════════════════════════════════════════════════════════

Documentação Completa:
├─ ATUALIZACOES_29JAN2026.md - Detalhes técnicos
├─ DESIGN_VISUAL_DEMO.txt - Demonstração visual
├─ ESPECIFICACAO_TECNICA_FORMAL.txt - Requisitos
└─ CONFORMIDADE_TECNICA.txt - Certificação

Dev Server:
├─ URL: http://localhost:3000
├─ Terminal: npm run dev
├─ HMR Port: 5173 (automático)
└─ Logs: Console do terminal

Servidor Piloto AUDESP:
├─ URL: https://audesp-piloto.tce.sp.gov.br
├─ Login: POST /login
├─ Transmit: POST /f5/enviar-prestacao-contas-convenio
└─ Query: GET /f5/consulta/{protocolo}


═════════════════════════════════════════════════════════════════════════════════

Última Atualização: 29 de Janeiro de 2026
Versão: 1.9.5
Status: ✅ Pronto para Uso

═════════════════════════════════════════════════════════════════════════════════
