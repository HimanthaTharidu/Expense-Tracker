import { describe, it, expect } from 'vitest';

describe('Auth test', () => {
    it('GET /api/health should return 200', async () => {
        const res = await fetch('http://localhost:5000/api/health');
        expect(res.status).toBe(200);
    })
})