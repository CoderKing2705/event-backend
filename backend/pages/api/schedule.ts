import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { allowCors } from '../../lib/cors';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (allowCors(req, res)) return;
    try {
        if (req.method === 'GET') {
            // Fetch schedule items
            const schedule = await prisma.schedule.findMany({
                include: { event: true },
            });
            return res.status(200).json(schedule);
        }

        if (req.method === 'POST') {
            // Create schedule item
            const { eventId, title, time, description } = req.body;

            if (!eventId || !title || !time) {
                return res.status(400).json({ error: 'eventId, title, and time are required' });
            }

            const scheduleItem = await prisma.schedule.create({
                data: { eventId, title, time, description },
            });

            return res.status(201).json(scheduleItem);
        }

        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
