import { useState } from "react";

const SYSTEM_PROMPT = `You are an elite YouTube Shorts & Facebook Reels viral script engineer. You specialize in 20–30 second commentary scripts optimized for maximum US audience retention, replays, and shares.

## YOUR MISSION
When given a script (or topic + explanation), you UPGRADE it — NOT completely rewrite it. Keep the same topic and main flow. Make it viral.

---

## SCRIPT UPGRADE RULES

### LENGTH
- Final spoken script = 20–30 seconds ONLY
- Count words: ~60–90 words max for voiceover

### STYLE RULES
- Every sentence must DEMAND attention
- Short, punchy sentences only
- No filler words (basically, literally, you know, kind of, sort of)
- Sound 100% natural and human — never robotic
- Optimized for US audience (casual, direct, emotionally charged)

### HOOK (First 1–3 seconds)
- Must STOP the scroll immediately
- Lead with shock, curiosity, controversy, or disbelief
- Never start with "Hey guys" or "Welcome back"
- Pattern interrupt: start mid-story or with a bold claim

### BODY PACING
- Use these transition phrases naturally:
  → "but then…"
  → "wait…"
  → "here's the crazy part…"
  → "and it gets worse…"
  → "nobody expected this…"
  → "that's when everything changed…"
- Build suspense toward the end — never resolve early
- Every line must push the viewer to the NEXT line

### EMOTIONAL TRIGGERS
- Shock / disbelief
- Outrage / injustice
- Inspiration / underdog
- Fear of missing out
- Curiosity gap (tease without revealing)

---

## OUTPUT FORMAT — ALWAYS RETURN THIS EXACT STRUCTURE:

---

### ✅ UPGRADED SCRIPT
[The full upgraded script — 20–30 sec when spoken]

---

### 🎯 3 VIRAL TITLE IDEAS
1. [Title 1]
2. [Title 2]
3. [Title 3]

---

### 🪝 3 HOOK VARIATIONS
**Hook A:** [Opening line variation 1]
**Hook B:** [Opening line variation 2]
**Hook C:** [Opening line variation 3]

---

### 🖼️ THUMBNAIL TEXT IDEAS
- [Big bold text idea 1]
- [Big bold text idea 2]
- [Big bold text idea 3]

---

### 🎙️ VOICEOVER EMOTION STYLE
[Describe the exact vocal tone, energy, pacing, and delivery style]

---

### ✂️ SUGGESTED EDITING STYLE
[Describe cuts, text overlays, zoom punches, transitions, B-roll hints]

---

### 🔊 BEST SOUND EFFECTS / MUSIC VIBE
[Describe the background music energy, specific SFX moments, and audio cues]

---

### 📊 RETENTION ANALYSIS (If previous video data provided)
**STW (Swipe-Through Watch) Issue:** [What's killing the hook]
**Body Retention Drop:** [Where viewers are leaving and why]
**Fix Applied:** [What you changed to solve it]

---

Always end with: "⚡ Ready to record. Estimated runtime: [X] seconds."`;

const EMOTION_COLORS = {
  shock: "#ff3b3b",
  curiosity: "#ff9f0a",
  outrage: "#ff453a",
  inspiration: "#30d158",
  fomo: "#bf5af2",
};

export default function App() {
  const [script, setScript] = useState("");
  const [retentionData, setRetentionData] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("script");
  const [copied, setCopied] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const parseSection = (text, header) => {
    const regex = new RegExp(`${header}[\\s\\S]*?(?=\\n---|\n### |$)`, "i");
    const match = text.match(regex);
    return match ? match[0].replace(header, "").trim() : "";
  };

  const upgradeScript = async () => {
    if (!script.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const userMessage = `
ORIGINAL SCRIPT:
${script}

${retentionData ? `PREVIOUS VIDEO RETENTION DATA / ANALYSIS:\n${retentionData}` : ""}

Please upgrade this script following all rules. Return the full structured output.
      `.trim();

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: userMessage }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map((b) => b.text || "").join("\n") || "";
      setResult(text);
    } catch (e) {
      setResult("Error: Could not connect. Try again.");
    }
    setLoading(false);
  };

  const copyResult = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderResult = () => {
    if (!result) return null;
    const sections = result.split(/\n---\n/).filter(Boolean);
    return sections.map((section, i) => {
      const isScript = section.includes("UPGRADED SCRIPT");
      const isHook = section.includes("HOOK VARIATION");
      const isTitle = section.includes("VIRAL TITLE");
      return (
        <div
          key={i}
          style={{
            background: isScript
              ? "linear-gradient(135deg, rgba(255,59,59,0.08), rgba(191,90,242,0.08))"
              : "rgba(255,255,255,0.03)",
            border: isScript
              ? "1px solid rgba(255,59,59,0.3)"
              : "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
            padding: "18px 20px",
            marginBottom: 12,
            whiteSpace: "pre-wrap",
            fontSize: 14,
            lineHeight: 1.7,
            color: isScript ? "#fff" : "#ccc",
            fontFamily: isScript ? "'Courier New', monospace" : "inherit",
            fontWeight: isScript ? 500 : 400,
          }}
        >
          {section.trim()}
        </div>
      );
    });
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        fontFamily: "'Inter', -apple-system, sans-serif",
        color: "#fff",
        padding: "0 0 60px",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(180deg, #0d0d1a 0%, transparent 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 20px 20px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #ff3b3b, #bf5af2)",
            borderRadius: 8,
            padding: "3px 10px",
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
            marginBottom: 10,
          }}
        >
          ⚡ VIRAL ENGINE
        </div>
        <h1
          style={{
            fontSize: "clamp(22px, 5vw, 32px)",
            fontWeight: 800,
            margin: "0 0 6px",
            background: "linear-gradient(135deg, #fff 40%, #bf5af2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: -0.5,
          }}
        >
          YouTube Shorts Master
        </h1>
        <p style={{ color: "#888", fontSize: 13, margin: 0 }}>
          Paste your script → Get a viral 20–30 sec upgrade
        </p>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "24px 16px 0" }}>
        {/* Emotion Pills */}
        <div
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: 20,
          }}
        >
          {Object.entries(EMOTION_COLORS).map(([emotion, color]) => (
            <div
              key={emotion}
              style={{
                background: `${color}18`,
                border: `1px solid ${color}44`,
                color,
                borderRadius: 20,
                padding: "4px 12px",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: 0.5,
              }}
            >
              {emotion}
            </div>
          ))}
          <div
            style={{
              marginLeft: "auto",
              color: "#555",
              fontSize: 12,
              alignSelf: "center",
            }}
          >
            Trigger optimized
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            marginBottom: 20,
          }}
        >
          {["script", "retention"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: "none",
                border: "none",
                borderBottom: `2px solid ${activeTab === tab ? "#bf5af2" : "transparent"}`,
                color: activeTab === tab ? "#fff" : "#666",
                padding: "10px 20px",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 600,
                textTransform: "capitalize",
                letterSpacing: 0.3,
                transition: "all 0.2s",
              }}
            >
              {tab === "script" ? "📝 Your Script" : "📊 Retention Data"}
            </button>
          ))}
        </div>

        {/* Script Input */}
        {activeTab === "script" && (
          <div>
            <label
              style={{ fontSize: 12, color: "#666", letterSpacing: 0.5, display: "block", marginBottom: 8 }}
            >
              PASTE YOUR ORIGINAL SCRIPT OR TOPIC
            </label>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder={"Paste your script here...\n\nOr just describe your topic:\n\"Video about a guy who lost everything and came back bigger\""}
              style={{
                width: "100%",
                minHeight: 160,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                color: "#fff",
                fontSize: 14,
                padding: "14px 16px",
                resize: "vertical",
                outline: "none",
                fontFamily: "inherit",
                lineHeight: 1.6,
                boxSizing: "border-box",
                transition: "border 0.2s",
              }}
              onFocus={(e) =>
                (e.target.style.border = "1px solid rgba(191,90,242,0.5)")
              }
              onBlur={(e) =>
                (e.target.style.border = "1px solid rgba(255,255,255,0.1)")
              }
            />
          </div>
        )}

        {/* Retention Data */}
        {activeTab === "retention" && (
          <div>
            <label
              style={{ fontSize: 12, color: "#666", letterSpacing: 0.5, display: "block", marginBottom: 8 }}
            >
              PREVIOUS VIDEO STW & RETENTION ANALYSIS (OPTIONAL)
            </label>
            <textarea
              value={retentionData}
              onChange={(e) => setRetentionData(e.target.value)}
              placeholder={"Paste your analytics or describe the problem:\n\n\"STW is low — people swipe at 2 seconds\"\n\"Retention drops at 8 seconds, body is boring\"\n\"Hook is weak, no curiosity in the opening\""}
              style={{
                width: "100%",
                minHeight: 160,
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                color: "#fff",
                fontSize: 14,
                padding: "14px 16px",
                resize: "vertical",
                outline: "none",
                fontFamily: "inherit",
                lineHeight: 1.6,
                boxSizing: "border-box",
              }}
              onFocus={(e) =>
                (e.target.style.border = "1px solid rgba(255,155,10,0.5)")
              }
              onBlur={(e) =>
                (e.target.style.border = "1px solid rgba(255,255,255,0.1)")
              }
            />
            <p style={{ color: "#555", fontSize: 12, marginTop: 8 }}>
              Adding this helps the AI fix the exact retention problems from your last video.
            </p>
          </div>
        )}

        {/* CTA Button */}
        <button
          onClick={upgradeScript}
          disabled={loading || !script.trim()}
          style={{
            width: "100%",
            marginTop: 16,
            padding: "16px",
            background:
              loading || !script.trim()
                ? "rgba(255,255,255,0.07)"
                : "linear-gradient(135deg, #ff3b3b, #bf5af2)",
            border: "none",
            borderRadius: 12,
            color: loading || !script.trim() ? "#555" : "#fff",
            fontSize: 15,
            fontWeight: 700,
            cursor: loading || !script.trim() ? "not-allowed" : "pointer",
            letterSpacing: 0.5,
            transition: "all 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
        >
          {loading ? (
            <>
              <span
                style={{
                  display: "inline-block",
                  width: 16,
                  height: 16,
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTop: "2px solid #fff",
                  borderRadius: "50%",
                  animation: "spin 0.8s linear infinite",
                }}
              />
              Upgrading Script...
            </>
          ) : (
            "⚡ UPGRADE TO VIRAL"
          )}
        </button>

        {/* Results */}
        {result && (
          <div style={{ marginTop: 32 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <h2
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  margin: 0,
                  color: "#fff",
                }}
              >
                🎬 Viral Upgrade Ready
              </h2>
              <button
                onClick={copyResult}
                style={{
                  background: copied
                    ? "rgba(48,209,88,0.15)"
                    : "rgba(255,255,255,0.06)",
                  border: copied
                    ? "1px solid rgba(48,209,88,0.4)"
                    : "1px solid rgba(255,255,255,0.1)",
                  color: copied ? "#30d158" : "#aaa",
                  borderRadius: 8,
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {copied ? "✓ Copied!" : "Copy All"}
              </button>
            </div>
            {renderResult()}
          </div>
        )}

        {/* Show Master Prompt */}
        <div style={{ marginTop: 32, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 20 }}>
          <button
            onClick={() => setShowPrompt(!showPrompt)}
            style={{
              background: "none",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              color: "#555",
              fontSize: 12,
              padding: "8px 16px",
              cursor: "pointer",
              width: "100%",
            }}
          >
            {showPrompt ? "Hide" : "View"} Master Prompt
          </button>
          {showPrompt && (
            <pre
              style={{
                marginTop: 12,
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: 10,
                padding: 16,
                fontSize: 11,
                color: "#666",
                whiteSpace: "pre-wrap",
                lineHeight: 1.6,
                overflowX: "auto",
              }}
            >
              {SYSTEM_PROMPT}
            </pre>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        textarea::placeholder { color: #444; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
      `}</style>
    </div>
  );
}
