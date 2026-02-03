import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase/client';

export async function POST(req: Request) {
    try {
        const { messages, sessionId, competencyId } = await req.json();

        // 1. Récupérer l'historique sémantique (logic_tags) pour le Nudge
        const { data: history } = await supabase
            .from('messages')
            .select('logic_tags')
            .eq('session_id', sessionId)
            .order('created_at', { ascending: false })
            .limit(5);

        // TODO: Intégrer OpenAI / Anthropic ici
        // Pour l'instant, simulation d'une réponse socratique
        const mockResponse = "C'est un excellent début de réflexion ! Mais dis-moi, qu'est-ce qui se passerait si tu essayais de regrouper les termes d'un même côté ?";
        const mockTags = ["suggestion_regroupement"];

        // 2. Enregistrer le message de l'assistant
        const { data: newMessage, error } = await supabase
            .from('messages')
            .insert({
                session_id: sessionId,
                role: 'assistant',
                content: mockResponse,
                logic_tags: mockTags,
                hints_used: 0
            })
            .select()
            .single();

        if (error) throw error;

        return NextResponse.json({
            content: mockResponse,
            logic_tags: mockTags
        });

    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
