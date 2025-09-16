import type { NextApiRequest, NextApiResponse } from 'next';

export function allowCors(req: NextApiRequest, res: NextApiResponse) {
    res.setHeader('Access-Control-Allow-Origin', '*'); // or a specific domain
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return true; // tell caller to stop
    }

    return false; // proceed to normal logic
}
