# Plan d'Implémentation : Intelligence Socratique (Claude 3.5)

Ce plan détaille le passage du chat de test à un véritable mentor intelligent pour Fatoumata.

## Choix du Modèle
**Modèle recommandé : Claude 3.5 Sonnet (Anthropic)**
- Meilleure adhérence aux instructions socratiques (ne donne pas la réponse).
- Ton plus humain et nuancé pour une élève de 4ème.
- Excellentes capacités de raisonnement.

## Changements Proposés

### 1. Backend & IA
#### [MODIFY] [route.ts](file:///Users/rama/Documents/fatou/app/api/chat/route.ts)
- Intégrer le `Vercel AI SDK` (`streamText`).
- Utiliser le `Socratic System Prompt` (consignes strictes de non-réponse).
- Gérer le contexte historique (messages passés) pour assurer la continuité.
- Extraire les `logic_tags` (patterns de pensée) via l'IA.

#### [NEW] [socratic_prompt.ts](file:///Users/rama/Documents/fatou/lib/ai/prompts.ts)
- Définition du personnage du "Mentor Bienveillant".
- Instructions sur les 3 niveaux d'indices (Subtil, Guidé, Direct).
- Liste des interdits (ne jamais donner le résultat final).

### 2. Persistance & Score
#### [MODIFY] [ChatInterface.tsx](file:///Users/rama/Documents/fatou/components/chat/ChatInterface.tsx)
- Synchroniser le calcul du score d'autonomie avec la DB Supabase.
- Enregistrer chaque message et pattern détecté.

## Plan de Vérification

### Tests Automatisés
- `npm run build` : Vérifier que l'intégration du SDK ne casse pas le build.

### Vérification Manuelle
- Simuler une question de maths (ex: "Combien font 3x + 2 = 11 ?").
- Vérifier que l'IA ne donne pas "x=3" mais demande "Que faut-il faire pour isoler x ?".
- Vérifier que la jauge d'autonomie baisse correctement lors de l'utilisation d'un indice.
