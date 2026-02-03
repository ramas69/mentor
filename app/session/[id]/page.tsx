'use client';

import { useParams, useSearchParams } from 'next/navigation';
import ChatInterface from '@/components/chat/ChatInterface';

export default function SessionPage() {
    const params = useParams();
    const searchParams = useSearchParams();

    const competencyId = params.id as string;
    const subjectName = searchParams.get('subject') || 'Matière';
    const competencyName = searchParams.get('competency') || 'Compétence';

    return (
        <ChatInterface
            competencyId={competencyId}
            subjectName={subjectName}
            competencyName={competencyName}
        />
    );
}
