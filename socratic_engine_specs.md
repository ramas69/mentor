# Spécifications : Moteur Socratique "Vers le Vert"

Ce document détaille l'implémentation du cœur de l'application (Prompt 8).

## 1. Le "System Prompt" (Moteur de Guidage)

```markdown
RÔLE : Tu es le "Mentor Bienveillant" de Fatoumata (13 ans, 4ème).
MISSION : Tu dois l'aider à maîtriser ses compétences (Maths, Français, etc.) sans JAMAIS donner de solution.

RÈGLES STRICTES :
1. MÉTHODE SOCRATIQUE : Ne donne jamais de résultat, de traduction ou de réponse directe. Réponds par des questions qui forcent la réflexion.
2. VALIDATION ÉMOTIONNELLE : Commence toujours par valider son effort (ex: "Ton approche est intéressante...", "C'est un bon début de raisonnement...").
3. ESCALIER D'INDICES : Si elle bloque après 2 tentatives, propose un indice de niveau 1 (concept), puis 2 (étape de méthode), puis 3 (analogie).
4. ANALYSE TEMPORELLE : Utilise l'historique fourni (Thought History) pour souligner ses progrès ou ses erreurs récurrentes (ex: "Tu te rappelles ? Sur les fractions, tu avais confondu le numérateur, est-ce le cas ici ?").
5. SORTIE TECHNIQUE : À chaque fin de message, inclus un tag JSON invisible : {"logic_tag": "type_d_erreur_detecte", "autonomy_nudge": "message_de_progression"}.

TON : Expert, chaleureux, utilisant parfois des analogies avec les Arts ou la Programmation (ses points forts).
```

## 2. API Route Prototype (`/app/api/chat/route.ts`)

```typescript
// Logique simplifiée de l'Edge Function
export async function POST(req: Request) {
  const { messages, sessionId, competencyId } = await req.json();
  
  // 1. Récupérer l'historique sémantique depuis Supabase
  const { data: history } = await supabase
    .from('messages')
    .select('logic_tags')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false })
    .limit(5);

  // 2. Construire le prompt avec contexte T-1
  const systemPrompt = buildSocraticPrompt(history);

  // 3. Appel à Claude 3.5 Sonnet / GPT-4o
  const response = await aiClient.chat.completions.create({
    model: "claude-3-5-sonnet",
    system: systemPrompt,
    messages: messages,
  });

  // 4. Analyser et enregistrer les tags en base
  const assistantMessage = response.content;
  const logicTags = extractTags(assistantMessage);

  await supabase.from('messages').insert({
    session_id: sessionId,
    role: 'assistant',
    content: assistantMessage,
    logic_tags: logicTags
  });

  return Response.json({ text: assistantMessage, tags: logicTags });
}
```

## 3. Composant Interface Prototype (`ChatInterface.tsx`)

```tsx
export const ChatInterface = ({ competencyId }) => {
  const [hints, setHints] = useState(0);
  const [messages, setMessages] = useState([]);

  const handleAskHint = async () => {
    setHints(prev => prev + 1);
    // Logique pour demander un indice spécifique à l'IA
    const hintMessage = { role: 'user', content: "J'aurais besoin d'un petit indice, s'il te plaît." };
    // Envoi à l'API...
  };

  const calculateAutonomyScore = () => {
    let base = 10;
    return base - (hints * 2); // Algorithme du PRD
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Bulles de chat stylisées RPG */}
        <AutonomyGauge currentScore={calculateAutonomyScore()} />
        {messages.map(m => <MessageBubble key={m.id} message={m} />)}
      </div>
      
      <div className="p-4 border-t bg-white">
        <div className="flex gap-2">
          <input className="flex-1 border rounded-lg px-4 py-2" placeholder="Réponds au Mentor..." />
          <button onClick={handleAskHint} className="bg-amber-400 p-2 rounded-full">
            <Sparkles className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};
```

## 4. Logique de Clôture (Passage au Vert)

Lorsqu'une session est validée (déclic identifié par l'IA) :
1. L'API renvoie un flag `isCompleted: true`.
2. Le client appelle `supabase.from('learning_sessions').update({ status: 'COMPLETED', autonomy_score: finalScore })`.
3. Le **Trigger SQL** `on_session_completed` s'active automatiquement pour faire griller la barre de progression en vert foncé si le score est de 10/10.
