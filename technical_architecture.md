# Architecture & Structure Technique : Vers le Vert

Ce document détaille l'organisation des fichiers et le flux logique pour garantir la synchronisation entre l'UI et Supabase.

## 🏗️ Structure des Dossiers (Next.js 15 App Router)

```text
/
├── app/
│   ├── (auth)/             # Auth (login, register)
│   ├── (dashboard)/        # Layout protégé
│   │   ├── page.tsx        # Dashboard principal ("Jardin")
│   │   └── subject/[id]/   # Liste des compétences par matière
│   ├── session/[id]/       # Chat Socratique (Mode focus)
│   ├── api/
│   │   ├── chat/           # Route pour l'IA
│   │   └── sync/           # Synchronisation spécifique (scores, statuses)
│   └── layout.tsx
├── components/
│   ├── ui/                 # Atomes (Buttons, Inputs stylisés)
│   ├── chat/               # SocraticChat, MessageBubble, AutonomyGauge
│   ├── dashboard/          # GrowthBar, SubjectCard
│   └── icons/              # Lucide Icons personnalisées
├── lib/
│   ├── supabase/           # Config client/server (auth-helpers)
│   ├── ai/                 # SDK config et Socratic Prompting
│   └── constants/          # Palette de couleurs, config bulletin
├── services/               # Logique métier découplée
│   ├── chatService.ts      # Gestion des messages et flux IA
│   ├── scoreService.ts     # Calcul d'autonomie et promotion de niveau
│   └── analyticsService.ts # Extraction de logic_tags et historique
├── types/                  # Types TypeScript stricts
│   ├── database.ts         # Types générés via Supabase CLI
│   └── app.ts              # Interfaces UI (Competency, Session, etc.)
├── hooks/                  # useSocraticSession, useAutonomyGauge
└── middleware.ts           # Protection des routes via Supabase Auth
```

## 🔄 Flux de Données (Synchronisation & IA)

### 1. La Session de Chat Temps Réel
- **Envoi** : L'utilisateur saisit un message -> `chatService.ts` envoie à `/api/chat`.
- **Sauvegarde** : Le message est instantanément enregistré dans la table `messages` de Supabase côté serveur.
- **Réception IA** : L'Edge Function récupère l'historique récent et le contexte socratique avant d'interroger Claude/GPT.

### 2. Analyse Sémantique & Logic Tags
- **Extraction** : En fin de réponse, l'IA inclut une structure JSON (invisible pour l'élève) contenant les `logic_tags`.
- **Persistance** : `analyticsService.ts` extrait ces tags et met à jour la colonne `logic_tags` (JSONB) du message en DB.
- **Usage** : Ces tags servent à alimenter la jauge de "Dette Technique" académique.

### 3. Suivi d'Évolution (Comparaison T vs T-1)
- **Mémoire** : Avant chaque tour de chat, le système récupère les `logic_tags` des 3 dernières sessions de la *même compétence*.
- **Guidage** : L'IA reçoit ces tags dans son "Instruction Système" pour adapter son discours ("Je vois que tu es encore bloquée sur les signes, comme la semaine dernière... essayons une autre image.").

## 🛠️ Stack Technique & Bibliothèques
- **Frontend** : Next.js 15, Tailwind CSS.
- **Backend** : Supabase (PostgreSQL, Realtime, Auth).
- **IA** : SDK Vercel AI (compatible Claude/GPT).
- **Animations** : `framer-motion` (Transitions de couleurs des segments de puissance).
- **Icônes** : `lucide-react`.
