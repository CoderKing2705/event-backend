import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { allowCors } from '../../lib/cors';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (allowCors(req, res)) return;
    try {
        if (req.method === 'GET') {
            // Fetch all speakers
            const speakers = await prisma.speaker.findMany({
                include: { event: true }, // also include event details if needed
            });
            return res.status(200).json(speakers);
        }

        if (req.method === 'POST') {
            // Create new speaker
            const { eventId, name, designation, bio, photoUrl } = req.body;

            if (!eventId || !name) {
                return res.status(400).json({ error: 'eventId and name are required' });
            }

            const speaker = await prisma.speaker.create({
                data: { eventId, name, designation, bio, photoUrl },
            });

            return res.status(201).json(speaker);
        }

        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
