import { Router } from "express";
import { z } from "zod";

const router = Router();

const QuerySchema = z.object({
    wallet: z.string().min(20),
});

router.get("/fairscore", async (req, res) => {
    const parsed = QuerySchema.safeParse(req.query);
    if (!parsed.success) {
        return res.status(400).json({ error: "Invalid wallet" });
    }

    const { wallet } = parsed.data;
    const FAIRKEY = process.env.FAIRKEY;

    if (!FAIRKEY) {
        // Dev-friendly fallback so you can keep building without the key
        return res.status(200).json({
            wallet,
            fair_score: null,
            note: "FAIRKEY not set. Returning null score (Tier 0).",
        });
    }

    try {
        const url = `https://api2.fairscale.xyz/fairScore?wallet=${encodeURIComponent(wallet)}`;

        const r = await fetch(url, {
            headers: {
                fairkey: FAIRKEY,
            },
        });

        if (!r.ok) {
            const text = await r.text();
            return res.status(r.status).json({ error: "FairScale API error", details: text });
        }

        const data = (await r.json()) as { fair_score?: number };

        return res.status(200).json({
            wallet,
            fair_score: typeof data.fair_score === "number" ? data.fair_score : null,
        });
    } catch (e: any) {
        return res.status(500).json({ error: "Failed to fetch FairScore", details: String(e?.message || e) });
    }
});

export default router;
