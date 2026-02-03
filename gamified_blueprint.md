# Plan de Montage Gamifié : Routes & Composants (.tsx)

Ce document liste les fichiers à créer pour l'interface "Jardin de Compétences" et "Quête Socratique".

## 🛣️ Routes Next.js (App Router)
- `app/page.tsx` : Dashboard "Jardin de Compétences" (Vue d'ensemble).
- `app/subject/[id]/page.tsx` : Vue détaillée d'une matière (Liste des segments).
- `app/session/[id]/page.tsx` : Interface de Quête Socratique (Action).
- `app/evolution/page.tsx` : Le Miroir de la Pensée (Analyse temporelle).
- `app/login/page.tsx` : Entrée dans l'aventure.

## 🧱 Composants UI (`components/`)

### Dashboard & Navigation
- `components/GrowthBar.tsx` : Barre segmentée (4 blocs) avec animations de remplissage.
- `components/SubjectNode.tsx` : Icône de matière interactive style "noeud de talent".
- `components/GlobalProgress.tsx` : Statut global de Fatoumata "Niveau de Maîtrise".

### Session Socratique
- `components/QuestChat.tsx` : Le moteur de dialogue maïeutique.
- `components/MentorBubble.tsx` : Bulle de texte du "Mentor Bienveillant" avec avatar animé.
- `components/AutonomyGauge.tsx` : Jauge circulaire montrant le bonus/malus d'autonomie en temps réel.
- `components/HintCrystal.tsx` : Boutons d'indices stylisés (énergie consommatrice).

### Évolution & Analyse
- `components/ThoughtComparison.tsx` : Side-by-side des anciens et nouveaux schémas de pensée.
- `components/LogicTagCloud.tsx` : Visualisation des étiquettes d'erreurs récurrentes résolues.

### Effets & Feedback
- `components/ParticleOverlay.tsx` : Système de particules (confettis/étincelles vert foncé).
- `components/SuccessModal.tsx` : Pop-up de célébration RPG lors d'un "Level Up" de compétence.

## 💾 Interactions Supabase par Page
- **Dashboard** : `select subjects, competencies` -> Calcul de l'état des segments.
- **Session** : `insert learning_sessions`, `insert messages`, `upsert competencies` (Calcul final du score).
- **Évolution** : `select thought_history` -> Comparaison sémantique gérée par l'IA.

---
## ✨ Palette de Couleurs "Power Segments"
- **Segment 1 (Faible)**: `bg-red-500` (🔴 Alerte)
- **Segment 2 (Fragile)**: `bg-amber-400` (🟡 En éveil)
- **Segment 3 (Maîtrisé)**: `bg-emerald-400` (🟢 Épanoui)
- **Segment 4 (Total)**: `bg-emerald-900` (🌲 Maître du Jardin)
