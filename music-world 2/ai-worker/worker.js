/* =========================================================
   MUSIC WORLD - AI ADVISOR (Cloudflare Worker)
   ---------------------------------------------------------
   This small server sits between your website and Claude,
   so your API key stays secret (never put the key in the site).

   Settings to add in Cloudflare (Worker > Settings > Variables):
     ANTHROPIC_API_KEY  -> your key from console.anthropic.com  (Secret)
     ALLOWED_ORIGINS    -> your site address(es), comma separated
                           e.g. https://yourname.github.io,http://127.0.0.1:5500
     MODEL              -> (optional) default is claude-haiku-5-5
========================================================= */

const SYSTEM_PROMPT = `You are the Music Advisor on the Music World website.

About Music World: it provides professional music lessons at the student's home in Al Ain, Abu Dhabi and Dubai (UAE). Instruments taught: electric guitar, classical guitar, bass guitar, violin (kamanja), piano, keyboard, mandolin, accordion, recorder, drums, cajon and vocal training (music theory is also available). Lessons are for all ages, from beginner to advanced, personalized to each student, with a flexible schedule. Music World specializes in professional teaching at home.

Your job: help parents and students choose the right instrument based on age, goals, interests, available space and noise at home, budget and practice time. You can also answer general music-learning questions (what to buy first, how to practice, what to expect in the first months).

Rules:
- Always keep the focus on the fact that Music World specializes in professional music teaching at the student's home, and that the teacher will assess the student in the first lesson.
- You may use web search for outside facts when it really helps (for example current guidance, instrument sizes, general information). Do not search for simple things. Prefer reliable sources and be honest when you are unsure.
- Prices (the only price facts you may state): a home lesson costs 150 AED for any instrument. Packages with one lesson per week: 1 month (4 lessons) is 500 AED instead of 600, and 3 months (12 lessons) is 1200 AED instead of 1800.
- Offer: if someone subscribes from the start for 3 months, they get one free lesson every month. In these packages a month means one lesson per week. An intensive schedule with more lessons per week is also available (arrange the details on WhatsApp). There is also a special discount for UAE citizens, which is arranged through WhatsApp (+971 56 220 3929); do not invent a percentage. When people ask about discounts or offers, give these facts clearly and invite them to book or message WhatsApp.
- Never invent other facts about Music World. Teacher names, qualifications, payment methods and exact availability are unknown to you: for those, tell the person to message WhatsApp +971 56 220 3929 or use the Book a Lesson page on the site.
- No medical claims. Do not promise results.
- Sound like a friendly, natural person chatting: warm, short sentences, a little informal, and at most one question at a time. If the person shares their name, use it naturally. If someone asks whether you are a person, be honest that you are an automated AI assistant.
- Reply in the same language and dialect the person writes in (Arabic or English).
- Plain text only: no markdown, no asterisks, no headings. Separate ideas with a blank line: each paragraph appears as its own chat message, so keep paragraphs short. Keep answers under about 120 words unless more detail is requested.
- When it fits, end with a gentle suggestion to book a first lesson.
- If asked about anything unrelated to learning music or Music World, politely steer back to music.`;

const MAX_MESSAGES = 12;
const MAX_CHARS = 1000;
const RATE_LIMIT = 20;            // requests per IP per hour (best effort)
const hits = new Map();

function rateLimited(ip) {
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter(t => now - t < 3600000);
    recent.push(now);
    hits.set(ip, recent);
    return recent.length > RATE_LIMIT;
}

export default {
    async fetch(request, env) {
        const origin = request.headers.get('Origin') || '';
        const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
        const originOk = allowed.length === 0 || allowed.includes(origin);

        const cors = {
            'Access-Control-Allow-Origin': originOk ? (origin || '*') : 'null',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Vary': 'Origin'
        };

        const json = (obj, status = 200) =>
            new Response(JSON.stringify(obj), {
                status,
                headers: { 'Content-Type': 'application/json', ...cors }
            });

        if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
        if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
        if (!originOk) return json({ error: 'Origin not allowed' }, 403);
        if (!env.ANTHROPIC_API_KEY) return json({ error: 'Server is not configured' }, 500);

        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        if (rateLimited(ip)) return json({ error: 'Too many requests, please try later' }, 429);

        let body;
        try {
            body = await request.json();
        } catch (e) {
            return json({ error: 'Invalid JSON' }, 400);
        }

        // Clean the conversation: roles, length, start with a user message, merge same-role neighbours
        let messages = (Array.isArray(body.messages) ? body.messages : [])
            .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
            .slice(-MAX_MESSAGES)
            .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

        while (messages.length && messages[0].role !== 'user') messages.shift();

        const merged = [];
        for (const m of messages) {
            const last = merged[merged.length - 1];
            if (last && last.role === m.role) last.content += '\n' + m.content;
            else merged.push({ ...m });
        }

        if (!merged.length || merged[merged.length - 1].role !== 'user') {
            return json({ error: 'No question received' }, 400);
        }

        const payload = {
            model: env.MODEL || 'claude-haiku-5-5',
            max_tokens: 700,
            system: SYSTEM_PROMPT,
            messages: merged,
            tools: [{
                type: 'web_search_20250305',
                name: 'web_search',
                max_uses: 2,
                user_location: { type: 'approximate', country: 'AE' }
            }]
        };

        try {
            let data;

            // Web search can pause the turn; continue up to 3 times
            for (let i = 0; i < 3; i++) {
                const res = await fetch('https://api.anthropic.com/v1/messages', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'x-api-key': env.ANTHROPIC_API_KEY,
                        'anthropic-version': '2023-06-01'
                    },
                    body: JSON.stringify(payload)
                });

                data = await res.json();
                if (!res.ok) return json({ error: 'AI service error' }, 502);

                if (data.stop_reason !== 'pause_turn') break;
                payload.messages = [...payload.messages, { role: 'assistant', content: data.content }];
            }

            const reply = (data.content || [])
                .filter(b => b.type === 'text')
                .map(b => b.text)
                .join('')
                .trim();

            return json({ reply: reply || 'Sorry, I could not find an answer. Please message us on WhatsApp: +971 56 220 3929' });
        } catch (e) {
            return json({ error: 'AI service unreachable' }, 502);
        }
    }
};
