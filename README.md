# WolvDog 🐕‍🦺

App de adestramento pet por assinatura, com experiência gamificada estilo Duolingo e o mascote **Logan** (Akita Inu herói).

## Rodando

```bash
npm install
npm start          # Expo Go / dev client
npm run web        # preview no navegador
npm run typecheck
```

## Stack

Expo SDK 58 · Expo Router · TypeScript estrito · NativeWind v4 · Zustand (persistido em AsyncStorage) · Lucide · react-native-svg

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `app/` | Rotas: onboarding, mapa de missões `(tabs)/index`, perfil `(tabs)/profile`, missão `lesson/[id]`, edição `pet-edit` |
| `components/` | Logan (SVG), LoganSays, MissionRow, ModuleBanner, StatsHeader, HeroButton, form, icons, ProgressBar, PaywallModal, `lesson/*` |
| `store/` | `useAppStore` — pet, progresso, XP, streak, escudos, `isPro`, paywall |
| `services/` | Regras puras de gamificação e progressão, mock RevenueCat, repositório Supabase-ready, diálogos |
| `data/` | `mockData.ts` (fases, planos), `missionsExtra.ts` (missões novas e quizzes), `lessonBuilder.ts`, `specials.ts` (missões especiais de época), `guides.ts` (Guia do Tutor) — 6 fases, 25 missões |
| `types/` | Schema do domínio |
| `supabase/` | `schema.sql` com RLS |

## Identidade e vocabulário

Paleta do uniforme do Wolverine (amarelo `#FFC72C`, azul `#1E3A8A`, preto e branco) + pelagem do Logan. Títulos em Oswald; botões em estilo "quadrinho" (contorno preto + sombra sólida). Termos centralizados em `constants/brand.ts`:

| Conceito | Nome no app |
| --- | --- |
| Lição | Missão |
| XP | Garras |
| Streak | Sequência |
| Streak freeze | Osso Reserva |
| Nível | Patente |

## Regras de gamificação

- **Garras** = recompensa da missão + bônus de dificuldade (0/3/5). Refazer/reforçar rende 50%.
- **Sequência semanal:** o tutor escolhe a meta (3x, 4x, 5x por semana ou todo dia). A sequência conta semanas (seg–dom) com a meta batida. Bater a meta rende +30 garras.
- **Osso Reserva:** salva uma semana abaixo da meta. Ganha-se 1 a cada 4 semanas seguidas (Pro: a cada 2), máx. 2.
- **Treino de Reforço (repetição espaçada):** toda missão cumprida volta para revisão — "difícil" no dia seguinte, "médio" em 3 dias, "fácil" em 7, com intervalos crescentes. Até 3 reforços por dia no Mapa de Missões; o reforço abre direto no treino prático.
- **Clicker digital** na etapa de treino: som + vibração no exato momento do acerto; cada clique conta uma repetição.
- **Diário de comportamento:** check-in semanal (1 = fora de controle, 5 = sob controle) para cada desafio do cão, com gráfico das últimas 8 semanas (`app/diary.tsx`).
- **Código de parceiro:** creches/hotéis indicam com um código cadastrado na tabela `partners` do Supabase (migração 005; códigos de teste `PARCEIRO30` e `AUAU`). O código fica salvo no perfil (`profiles.partner_code`) para medir aquisição e conversão por parceiro. Nenhum parceiro fica fixo no app.
- **Guia do Tutor (aba Guia):** consultas rápidas fora da trilha (primeiros socorros, calor, parque, monta, creche) em `data/guides.ts`, que funcionam offline. Cada uma tem 2 frases da veterinária, 3 passos do Logan e quando procurar o vet. A primeira leitura vale +5 garras, que não contam como dia de treino. Quem assina vem da tabela `experts` (migração 007). Sem especialista cadastrada, o Guia aparece genérico. O selo "Validado" só aparece nos guias listados em `experts.validated_guides`; os demais mostram "Em revisão". Os guias lidos sincronizam em `profiles.guide_reads`.
- **Quizzes:** missões teóricas têm 3–5 perguntas de múltipla escolha entre a Dica do Logan e o treino (+2 garras por acerto, só na primeira vez).
- **Clicker com parada automática:** ao atingir as repetições da missão, o clicker trava e segue para o Relatório do Treino.
- **Mídia de demonstração:** `practice.media` aceita Lottie (`.json`) ou vídeo curto (`.mp4`) em `assets/demos/`.
- Ordem pedagógica: Fase 1 Boas Maneiras & Conexão (grátis), 2 Comandos Essenciais, 3 Sanitário, 4 Passeio & Socialização, 5 Faro & Enriquecimento, 6 Ansiedade & Autocontrole. Da Fase 2 em diante exige Pro e a conclusão da fase anterior.
- Tipos de lição (`kind` da etapa prática): `practice` (clicker, repetições, cronômetro), `knowledge` e `checklist` (sem clicker nem cronômetro; botão "Li e entendi" / "Preparativos feitos").
- Missão especial "Réveillon sem medo" (`data/specials.ts`): card no topo da Home de novembro a janeiro, sons sintéticos de fogos/rojão/trovão com 5 níveis de volume. Fica fora da trilha e da contagem de missões.
- Textos com o nome do cão usam marcadores com artigo (`{pet}`, `{o_pet}`, `{do_pet}`, `{para_pet}`, `{com_pet}`, `{no_pet}`, `{ao_pet}`, `{ele}`, `{o/a}`), resolvidos pelo sexo do pet em `services/personalize.ts`.

## Planos (WolvDog Pro)

| Plano | Preço | Por cão adicional (50%) | Pacote RevenueCat |
| --- | --- | --- | --- |
| Mensal | R$ 21,90/mês | R$ 10,95/mês | `$rc_monthly` + `wolvdog_extra_pet_monthly` |
| Semestral (melhor valor) | R$ 109,90/semestre | R$ 54,95/semestre | `$rc_six_month` + `wolvdog_extra_pet_semiannual` |

O plano cobre 1 cão; o cálculo do total por número de cães está em `services/pricing.ts`.
- Primeiro acesso passa pelo onboarding (`app/onboarding.tsx`): tutor, cão, raça, peso/porte, idade, foco, meta semanal e lembrete.

## Conta e nuvem (Supabase)

Sem `.env` o app roda 100% local (sem login). Para ativar:

1. Crie um projeto em [supabase.com](https://supabase.com) (plano grátis).
2. **SQL Editor →** cole e rode `supabase/schema.sql` (projetos que já rodaram uma versão anterior: rode também os arquivos de `supabase/migrations/`).
3. **Authentication → Sign In / Providers → Email:** desligue "Confirm email" e confirme que **Email OTP Length = 6**.
4. **Authentication → Emails → Magic Link** (e **Confirm signup**): cole o conteúdo de `supabase/email-codigo.html` (assunto: `Seu código WolvDog: {{ .Token }}`). Sem isso o e-mail chega com um link em vez do código.
5. **Project Settings → API:** copie a *Project URL* e a *anon public key* para um arquivo `.env` (veja `.env.example`).
6. Reinicie o Expo com `--clear`.

Login **sem senha**: o tutor informa o e-mail e digita o código de 6 dígitos recebido (o mesmo fluxo cria a conta). O código só é pedido em aparelho novo ou após sair da conta. ⚠️ O e-mail padrão do Supabase tem limite baixo de envios por hora — para produção, configure um SMTP próprio (ex.: Resend) em Authentication → Emails → SMTP.

Fluxo: o onboarding acontece primeiro; depois o tutor cria conta (ou continua sem conta). Login em conta existente restaura a jornada da nuvem; conta nova envia o que já foi feito no aparelho. Alterações são sincronizadas em segundo plano (`services/sync.ts`).

## Lembretes diários

Notificações locais (`services/notifications.ts`) agendadas para os próximos 7 dias no horário escolhido; o lembrete do dia é pulado se o tutor já treinou. Reagendadas ao abrir o app e ao cumprir missões. Não funcionam no navegador.

## Build (APK / lojas)

Projeto EAS: `@wolvdogs-team/wolvdog` (conta Expo do contato@wolvdog.com). Perfis em `eas.json`:

- `eas build -p android --profile preview` → APK para instalar e testar
- `eas build --profile production` → builds das lojas

## Push do servidor (Android)

Firebase (FCM V1): `google-services.json` no projeto; a chave de servidor fica nas credenciais do EAS. Cada aparelho logado e com notificações permitidas salva seu Expo push token na tabela `push_tokens` (migração 008, `services/push.ts`); ao sair da conta o token é removido. Teste manual: pegue o token no Supabase e envie por https://expo.dev/notifications.

## Endereço web

O app web foi encerrado em 28/12/2026. https://wolvdog.expo.app (EAS Hosting) mostra uma página com os links das lojas (`components/WebClosedPage.tsx`) e **precisa continuar no ar**: hospeda /privacidade, /termos-de-uso e /excluir-conta, exigidas pelas lojas. Para atualizar: `npx expo export --platform web` e `npx eas-cli deploy --prod`. Em desenvolvimento (`npx expo start --web`) o app abre normalmente.

## Próximos passos de integração

- **Push automático (escopo):** uma rotina no Supabase (Edge Function + agendamento) decide para quem e quando enviar pela Expo Push API:
  - reengajar quem não treina há 7 dias;
  - avisar quando uma fase nova é liberada;
  - recado da especialista parceira.
  Precisa de limite de frequência por tutor e de uma opção de desligar nos ajustes.
- **Push no iPhone:** app nativo exige conta Apple Developer + APNs; a PWA pode usar Web Push (iOS 16.4+), por outro caminho.
- **RevenueCat:** `npx expo install react-native-purchases` e implementar `services/purchases.ts` (interface já pronta). `is_pro` no banco só deve ser alterado pelo webhook do RevenueCat.
- **Fotos do pet:** enviar para o Supabase Storage (hoje ficam só no aparelho).
- **Login com Google/Apple:** exige development build (não funciona no Expo Go).
