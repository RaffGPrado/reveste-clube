# Estrutura Geral e Navegação (o esqueleto que faz tudo fluir)

- **Design mobile-first** → 80%+ dos acessos serão pelo celular (jovens e famílias
  usam app/site no telefone). O layout deve ser responsivo e priorizar telas
  pequenas.
- **Menu simples e fixo** (bottom nav no mobile, top bar no desktop):
  o Home / Feed (peças disponíveis agora)
  o Marketplace / Catálogo
  o Meu Perfil / Guarda-roupa
  o Créditos & Assinatura
  o Comunidade / Eventos
  o Menu (☰) para extras (ajuda, regras, logout)
- **Cores e identidade:** A Definir.
- **Onboarding rápido** (primeiro acesso): 3-4 telas deslizantes explicando "Doe →
  Ganhe créditos → Troque por roupas novas → Renove sem comprar!". Botão
  grande "Começar agora" + login com Google/Apple/email.

# Fluxos Principais (o que o usuário mais usa)

- **Cadastro e Perfil** :
  o Rápido: email + senha ou social login.
  o Perfil obrigatório: tamanho (PP a GG+), gênero, estilo preferido (casual,
  street, elegante, etc.), medidas aproximadas (para sugestões).
  o Foto de perfil + "bio curta" para comunidade.
  o "Meu guarda-roupa digital": upload de peças que você já tem (para
  ganhar créditos iniciais ou mostrar disponibilidade).
- **Sistema de Créditos visível e transparente** :
  o Dashboard fixo no topo ou sidebar: "Saldo: 180 créditos" (com ícone de
  moeda verde).
  o Explicação clara: "Você ganha 30 créditos por peça doada aprovada" /
  "Esta blusa custa 45 créditos".
  o Histórico de transações (ganhos/gastos) em uma aba simples.
- **Marketplace / Catálogo de Peças** :
  o Feed infinito estilo Instagram/TikTok (scroll vertical) com fotos grandes e
  bonitas.

```
o Filtros intuitivos no topo (arrastáveis ou chips clicáveis):
▪ Tamanho, Cor, Categoria (blusa, calça, vestido, acessório),
Marca, Preço em créditos, Condição (novo/usado excelente).
▪ Ordenar: Mais recentes, Mais baratos em créditos, Populares.
o Cada card de peça: foto principal (múltiplas fotos ao clicar), título curto,
tamanho, créditos, nome do doador (com badge de nível:
Básico/Plus/Premium), botão "Trocar" ou "Reservar".
o Busca por texto + voz (útil para quem digita devagar).
```

- **Processo de Troca/Doação** (o coração do negócio):
  o Botão "Doar peça" grande e visível: tira foto → descreve (tamanho, marca,
  condição) → envia para aprovação (moderador verifica em 24-48h) →
  ganha créditos.
  o Para trocar: seleciona peça → confirma créditos → agenda entrega (pickup
  point em Recife, correio com código, ou encontro em evento).
  o Status da troca: "Pendente", "Aprovada", "Enviada", "Recebida" (com
  tracking simples).
- **Acesso rápido e intuitivo ao chat**

```
o Ícone de balão de mensagem ( ) fixo na barra inferior (mobile) ou
sidebar (desktop), sempre visível.
o No card de cada peça no marketplace: botão "Conversar com o
doador/vendedor" direto (abre chat privado com aquela pessoa).
o No perfil do usuário: aba "Mensagens" que lista todas as conversas
(como WhatsApp: foto do perfil + última mensagem + hora).
o Notificações push + in-app: "Você tem nova mensagem de @usuarioX
sobre a blusa jeans!".
o Mensagens de texto + emojis.
o Envio de fotos (essencial: usuário envia foto extra da peça ou
comprovante de envio).
o Envio de localização (integração simples com Google Maps para pontos
de encontro em Recife).
o Compartilhamento de links internos (ex: "Veja essa peça que combina:
[link]").
o Mensagens de sistema automáticas: "Troca iniciada! Créditos reservados
até confirmação de recebimento." ou "Peça aprovada pela moderação."
o Busca em conversas antigas.
```

- **Assinatura e Upgrade** :
  o Página dedicada "Meu Plano" com cards comparativos (como a tabela
  que sugeri antes: Básico, Plus, Premium).
  o Botão "Upgrade agora" em destaque no dashboard se o usuário estiver
  no Básico e gastar créditos rápido.

# o Pagamento recorrente via Pix, cartão (Stripe/Mercado Pago), com

```
lembrete, exemplo: "Renove por R$59,90/mês e ganhe +120 créditos!".
```

# Sistema de Avaliação

- **Base de cálculo** : A nota média do usuário é uma **estrela de 1 a 5** (com
  decimais, ex: 4.7), calculada automaticamente a partir de avaliações pós-
  transação. Inclui:
  o **Trocas** : Qualidade da peça recebida, precisão da descrição, rapidez no
  envio/resposta.
  o **Doações** : Condição real da peça doada (vs. descrita), impacto na
  comunidade (ex: peça popular gera bônus indireto).
  o **Outros** : Interações no chat (respostas educadas, úteis), participação em
  eventos (ex: organização de trocas coletivas).
- **Objetivo** : Reduzir fraudes (ex: peças ruins disfarçadas), aumentar engajamento
  (quem tem nota alta ganha visibilidade/prioridade) e criar "reputação
  sustentável" — alinhado ao tema eco do clube.
- **Integração com planos de assinatura** : Usuários Premium podem ter badges
  extras para notas altas (ex: "Eco Star 5.0"), e avaliações baixas podem limitar
  trocas no Básico (incentivo a melhorar ou upgradear).
- **Moderação** : Avaliações são revisadas se reportadas (ex: spam ou vingança), e
  usuários com nota abaixo de 3.0 recebem alertas/suspensão temporária.

# Funcionalidades no Site/App para Ser Acessível e Intuitivo

Para que o sistema seja fácil de usar (sem complicar a UX), integre-o de forma
orgânica, inspirado em apps como Mercado Livre, Uber ou Vinted. O foco é em
automação: o app calcula médias, mostra visualmente e dispara avaliações sem
esforço extra.

- **No Perfil do Usuário (Meu Perfil)**

```
o Visualização clara : No topo do perfil, um círculo com nota média (ex:
"4.8 " em verde se >4.0, amarelo se 3-4, vermelho se <3).
o Detalhamento : Aba "Avaliações" com lista cronológica: "Troca com
@usuarioX: 5 - 'Peça perfeita, envio rápido!' (há 2 dias)".
o Filtros simples : Ver só "Recebidas" ou "Enviadas" (como avaliações que
você deu vs. recebeu).
o Badge de reputação : Ícones automáticos (ex: para >4.5, para
doadores tops com >50 doações avaliadas bem).
```

- **Processo de Avaliação Pós-Transação (Fluxo Intuitivo)**
  o **Automático e rápido** : Após confirmar "Recebida" em uma troca/doação,
  pop-up imediato: "Avalie sua experiência com @usuarioY" — estrelas
  clicáveis (1-5) + campo opcional de texto curto (ex: "Recomendo!").
  o **Lembrete gentil** : Se não avaliar em 48h, notificação push/email: "Conte-
  nos como foi a troca para ajudar a comunidade!".
  o **Recíproco** : Ambas as partes avaliam (comprador/trocador e
  vendedor/doador), mas só após confirmação mútua para evitar bias.
  o **Tempo limite** : Avaliações só em até 7 dias pós-transação para manter
  fresco.
- **Integração com Outros Recursos**
  o **Marketplace** : No card de peça, mostre nota do doador (ex: "De
  @usuarioZ - 4.9 "). Filtro opcional: "Mostrar só vendedores com >4.0 ".
  o **Chat** : Após troca via chat, botão "Avaliar esta interação" no fim da
  conversa (inclui nota para comunicação).
  o **Comunidade** : Em grupos ou feeds, perfis com nota alta aparecem
  destacados (ex: "Top Membro: 5.0 "). Avaliações de eventos: "Como foi
  o workshop? Avalie o organizador!".
  o **Dashboard Geral** : No home, seção "Sua Reputação": gráfico simples de
  evolução da nota (ex: linha subindo com mais trocas positivas).
- **Acessibilidade e Intuitividade**
  o **Design simples** : Estrelas grandes e coloridas (amarelo para selecionar),
  texto legível ("Toque nas estrelas para avaliar").
  o **Feedback imediato** : Ao enviar avaliação, "Obrigado! Sua nota ajudou a
  comunidade. Média atualizada para 4.6 ".
  o **Ajuda contextual** : Tooltip no perfil: "Sua nota é a média de todas as
  transações. Melhore doando peças de qualidade!".

```
o Mobile-friendly : Pop-ups não bloqueiam tela, e avaliações via swipe (ex:
deslize para estrelas).
```

# Benefícios e Considerações

- **Prós** : Aumenta confiança (usuários evitam quem tem nota baixa), gamifica
  (quem quer nota alta participa mais), e diferencia o ReVeste Clube de brechós
  genéricos.
- **Contras potenciais e soluções** : Pode intimidar iniciantes — solução: nota
  inicial neutra (ex: 4.0 até 5 avaliações). Evite over-moderação para não frustrar.
- **Dados e privacidade** : Avaliações anônimas opcionais, e só médias públicas
  (cumpre LGPD no Brasil).

# Recursos que Tornam Intuitivo e Acessível

- **Acessibilidade WCAG básica** :
  o Contraste alto em textos.
  o Alt text em todas as imagens (obrigatório para SEO e deficientes visuais).
  o Navegação por teclado + leitor de tela compatível.
  o Fontes legíveis (mínimo 16px), botões grandes (mínimo 48x48px para
  toque).
- **Ajuda contextual** :
  o Tooltips ou "?" ao lado de elementos confusos (ex: "O que são
  créditos?").
  o FAQ flutuante ou chat simples (WhatsApp ou Intercom inicial).
- **Gamificação leve** :
  o Badges visíveis no perfil: "Membro Premium", "Top doador", "Eco
  Warrior" (por X trocas).
  o Notificações push/email: "Peça que você curtiu está disponível!", "Você
  ganhou 50 créditos!".
- **Comunidade integrada** :
  o Feed social: posts de membros ("Look do dia com peças do ReVeste Clube!"),
  comentários, likes.
  o Calendário de eventos presenciais em Recife (troca coletiva, workshop
  de customização).
- **Segurança e Confiança** :
  o Verificação de peças (moderadores aprovam fotos/descrições).

o Avaliações pós-troca (estrelas + comentário curto).
o Política clara de "peças em bom estado" e reembolso de créditos se algo
chegar ruim.
