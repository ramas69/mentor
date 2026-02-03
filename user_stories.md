# User Stories : Application "Vers le Vert"

Ces User Stories traduisent les fonctionnalités en interactions concrètes pour orienter le développement.

## 1. L'Utilisatrice (Fatoumata)

### Dashboard & Navigation
*   **US-F1** : En tant que Fatoumata, je veux voir immédiatement mes barres de progression horizontales par matière afin de savoir quelles compétences je dois prioriser pour "aller vers le vert".
*   **US-F2** : En tant que Fatoumata, je veux cliquer sur une compétence "Rouge" ou "Jaune" afin de lancer une session de travail spécifique pour l'améliorer.

### Dialogue Socratique
*   **US-F3** : En tant que Fatoumata, je veux échanger avec l'IA sur un exercice afin de comprendre mes erreurs par moi-même sans qu'on me donne la solution.
*   **US-F4** : En tant que Fatoumata, je veux pouvoir demander un "petit indice" (Escalier niveau 1) quand je suis bloquée afin de relancer ma réflexion sans perdre trop de points d'autonomie.
*   **US-F5** : En tant que Fatoumata, je veux répondre aux questions de l'IA sur "comment je pense" afin de prendre conscience de ma propre méthode de raisonnement.

### Gamification & Accomplissement
*   **US-F6** : En tant que Fatoumata, je veux voir l'animation de ma barre de progression passer du jaune au vert après une session réussie afin de ressentir la satisfaction du travail accompli.
*   **US-F7** : En tant que Fatoumata, je veux voir mon bonus d'autonomie augmenter quand je résous un problème complexe avec peu d'indices afin de me prouver que je deviens plus indépendante.

---

## 2. Le Système (IA + Supabase)

### Moteur Maïeutique
*   **US-S1** : En tant que Système, je veux identifier le type d'erreur commis par l'utilisateur (méthode, inattention, concept) afin de poser la question socratique la plus pertinente.
*   **US-S2** : En tant que Système, je veux limiter le nombre d'indices explicites afin de forcer l'utilisateur à mobiliser ses propres connaissances.

### Mémoire & Évolution
*   **US-S3** : En tant que Système, je veux enregistrer chaque étape de raisonnement (`thought_history`) dans Supabase afin de pouvoir analyser la progression entre hier et aujourd'hui.
*   **US-S4** : En tant que Système, je veux comparer une erreur passée résolue avec le raisonnement actuel afin de féliciter l'utilisateur sur son changement de méthode spécifique.
*   **US-S5** : En tant que Système, je veux mettre à jour le statut de maîtrise (`competencies`) immédiatement après la validation d'une session de travail par l'IA.

---

## 3. La Gamification (Expérience de Progrès)

*   **US-G1** : En tant que Système, je veux calculer un score d'autonomie basé sur le ratio (complexité du problème / indices utilisés) afin d'afficher un feedback gratifiant.
*   **US-G2** : En tant que Système, je veux déclencher des alertes positives ("Tu es à deux doigts du Vert !") quand une compétence approche du seuil de maîtrise satisfaisante.
