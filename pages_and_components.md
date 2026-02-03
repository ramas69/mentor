# Plan de Montage : Pages & Composants "Vers le Vert"

Ce document sert de guide pour la construction de l'interface Next.js 15.

## 1. Page d'Accueil (`/`)
*   **Objectif** : Authentification et présentation de la mission "Objectif Vert".
*   **Composants clés** :
    *   `AuthHero` : Message de bienvenue personnel pour Fatoumata.
    *   `LoginButton` : Connexion via Supabase Auth.
*   **Interactions Supabase** :
    *   `RLS` : Vérification de la session utilisateur.

## 2. Dashboard Principal (`/dashboard`)
*   **Objectif** : Vue d'ensemble de la progression par matière (US-F1).
*   **Composants clés** :
    *   `TotalProgressBar` : Moyenne globale de toutes les compétences.
    *   `SubjectGrid` : Grille de cartes par matière (Maths, Français, etc.).
    *   `SubjectCard` : Affiche l'icône, le nom et la mini-barre de progression.
*   **Interactions Supabase** :
    *   `READ subjects` : Récupérer la liste des matières.
    *   `READ competencies` : Calculer le score moyen par matière.

## 3. Détail d'une Matière (`/subject/[id]`)
*   **Objectif** : Cibler une compétence spécifique à travailler (US-F2).
*   **Composants clés** :
    *   `CompetencyList` : Liste verticale des compétences de la matière.
    *   `CompetencyRow` : Affiche le nom et le badge de couleur (Rouge, Jaune, Vert).
    *   `ActionButton` : Lancer la session de travail pour les compétences non-vertes.
*   **Interactions Supabase** :
    *   `READ competencies` : Filtrées par `subject_id`.

## 4. Session de Travail Socratique (`/session/[competencyId]`)
*   **Objectif** : Espace de dialogue maïeutique (US-F3, US-F4, US-F5).
*   **Composants clés** :
    *   `SocraticChat` : Fenêtre de dialogue plein écran type messagerie.
    *   `ThoughtBubble` : Messages de l'IA (Mentor Bienveillant).
    *   `HintSystem` : Boutons flottants pour demander un indice (Niveau 1, 2, 3).
    *   `AutonomyMeter` : Jauge visuelle qui fluctue selon les indices utilisés.
    *   `ConfettiOverlay` : Animation lors du succès final.
*   **Interactions Supabase** :
    *   `READ thought_history` : Récupérer le passif sur cette compétence pour le "Nudge".
    *   `INSERT learning_sessions` : Créer la session au début.
    *   `INSERT messages` : Enregistrer chaque échange.
    *   `UPDATE competencies` : Mise à jour de la couleur en fin de session.
    *   `INSERT thought_history` : Enregistrer l'analyse sémantique finale.

## 5. Profil & Réalisations (`/profile`)
*   **Objectif** : Valorisation du parcours et score total d'autonomie (US-F7).
*   **Composants clés** :
    *   `StatDashboard` : Nombre de compétences passées au vert, score total.
    *   `BadgeGallery` : Trophées débloqués par l'autonomie.
*   **Interactions Supabase** :
    *   `READ profiles` : Score total.
    *   `READ learning_sessions` : Statistiques de réussite.

---

## 🎨 Design System Code Shorthand
*   **Couleurs** : `bg-red-500`, `bg-amber-400`, `bg-emerald-500`, `bg-emerald-900`.
*   **Animations** : Utilisation de `framer-motion` pour les transitions de barres et les entrées de bulles de chat.
