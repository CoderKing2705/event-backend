import type { NextApiRequest, NextApiResponse } from 'next';
import { prisma } from '../../lib/prisma';
import { allowCors } from '../../lib/cors';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (allowCors(req, res)) return;
    try {
        if (req.method === 'GET') {
            // Fetch all registrations (or filter by eventId)
            const { eventId } = req.query;

            let registrations;
            if (eventId) {
                registrations = await prisma.registration.findMany({
                    where: { eventId: Number(eventId) },
                    include: { event: true },
                });
            } else {
                registrations = await prisma.registration.findMany({
                    include: { event: true },
                });
            }

            return res.status(200).json(registrations);
        }

        if (req.method === 'POST') {
            // Create new registration
            const { eventId, name, email, ticketType } = req.body;

            if (!eventId || !name || !email) {
                return res.status(400).json({ error: 'eventId, name, and email are required' });
            }

            const registration = await prisma.registration.create({
                data: { eventId, name, email, ticketType },
            });

            return res.status(201).json(registration);
        }

        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    } catch (err: any) {
        return res.status(500).json({ error: err.message });
    }
}
