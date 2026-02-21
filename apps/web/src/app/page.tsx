"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";
import { injected } from "wagmi/connectors";
import { useMemo, useEffect, useState } from "react";
import { getTier, TIER_RULES } from "@/lib/fairscore";

type ApiResp = { wallet: string; fair_score: number | null };

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const short = useMemo(() => {
    if (!address) return "";
    return `${address.slice(0, 6)}…${address.slice(-4)}`;
  }, [address]);

  const tier = useMemo(() => getTier(score), [score]);
  const rules = TIER_RULES[tier];

  useEffect(() => {
    if (!isConnected || !address) return;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const r = await fetch(`http://localhost:4000/v1/fairscore?wallet=${address}`);
        const data: ApiResp = await r.json();
        setScore(data.fair_score ?? null);
      } catch (e: any) {
        setError("Could not fetch FairScore (is the API running?)");
        setScore(null);
      } finally {
        setLoading(false);
      }
    })();
  }, [isConnected, address]);

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 720 }}>
      <h1>CredLane</h1>
      <p>Reputation-gated marketplace powered by FairScale FairScore.</p>

      {!isConnected ? (
        <button
          onClick={() => connect({ connector: injected() })}
          disabled={isPending}
        >
          {isPending ? "Connecting..." : "Connect Wallet"}
        </button>
      ) : (
        <div style={{ marginTop: 12 }}>
          <div>Connected: <b>{short}</b></div>
          <button style={{ marginTop: 12 }} onClick={() => disconnect()}>
            Disconnect
          </button>

          <hr style={{ margin: "20px 0" }} />

          <h3>FairScore</h3>
          {loading ? (
            <p>Fetching score…</p>
          ) : error ? (
            <p style={{ color: "crimson" }}>{error}</p>
          ) : (
            <>
              <p>
                Score: <b>{score ?? "Unknown / New"}</b>
              </p>
              <p>
                Tier: <b>{tier}</b>
              </p>

              <h4>What you can do</h4>
              <ul>
                <li>Open Market Access: <b>{rules.openMarketAccess ? "Yes" : "No (Starter Lane only)"}</b></li>
                <li>Max Task Value: <b>${rules.maxTaskValueUsd}</b></li>
                <li>Max Concurrent Tasks: <b>{String(rules.maxConcurrentTasks)}</b></li>
                <li>Payout Delay: <b>{rules.payoutDelayHours === 0 ? "Instant" : `${rules.payoutDelayHours}h`}</b></li>
              </ul>

              {!rules.openMarketAccess && (
                <div style={{ padding: 12, border: "1px solid #ddd", borderRadius: 10 }}>
                  <b>Starter Lane:</b> New wallets can still earn by completing starter tasks safely.
                </div>
              )}

              {score === null && (
                <p style={{ color: "#666", fontSize: 14 }}>
                  No FairScore available yet. You’re placed in the Starter Lane by default.
                </p>
              )}
            </>
          )}
        </div>
      )}
    </main>
  );
}
