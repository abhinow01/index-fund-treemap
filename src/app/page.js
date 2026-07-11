"use client"
import React, { useState, useMemo, useRef, useEffect, useCallback } from "react";
import * as d3 from "d3";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import {
  Search,
  X,
  ArrowLeft,
  Home,
  TrendingDown,
  TrendingUp,
  Info,
  SlidersHorizontal,
  Compass,
} from "lucide-react";
import RAW_SECTORS, {fmt , fmtInt ,  SECTORS , Tile } from "../utils/utils";
/* ------------------------------------------------------------------ */
/* DATA — illustrative sector & stock weights, not live index data     */
/* ------------------------------------------------------------------ */





const ALL_STOCKS = SECTORS.flatMap((s) => s.stocks);
const TOTAL_WEIGHT = +SECTORS.reduce((a, b) => a + b.weight, 0).toFixed(2);


/* ------------------------------------------------------------------ */
/* Treemap layout helper                                               */
/* ------------------------------------------------------------------ */

export const  layout = (items, width, height, valueKey = "weight") =>  {
  if (!width || !height || !items.length) return [];
  const root = d3
    .hierarchy({ children: items })
    .sum((d) => Math.max(d[valueKey] || 0, 0.0001));
  d3
    .treemap()
    .size([width, height])
    .paddingInner(3)
    .paddingOuter(3)
    .round(true)(root);
  return root.leaves().map((leaf) => ({
    ...leaf.data,
    x0: leaf.x0,
    y0: leaf.y0,
    x1: leaf.x1,
    y1: leaf.y1,
  }));
}


/* ------------------------------------------------------------------ */
/* Tile                                                                 */
/* ------------------------------------------------------------------ */
export const  useElementSize = () => {
  const ref = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}


/* ------------------------------------------------------------------ */
/* Main App                                                            */
/* ------------------------------------------------------------------ */

export default function CorporateIndiaMap() {
  const [tab, setTab] = useState("explore"); // explore | shock
  const [activeSectorId, setActiveSectorId] = useState(null);
  const [selectedStock, setSelectedStock] = useState(null);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const [shockSectorId, setShockSectorId] = useState("it");
  const [shockPct, setShockPct] = useState(-15);

  const [containerRef, { width, height }] = useElementSize();

  const activeSector = useMemo(
    () => SECTORS.find((s) => s.id === activeSectorId) || null,
    [activeSectorId]
  );

  const matches = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.trim().toLowerCase();
    return ALL_STOCKS.filter((s) => s.name.toLowerCase().includes(q)).slice(0, 7);
  }, [query]);

  const goHome = useCallback(() => {
    setActiveSectorId(null);
    setSelectedStock(null);
  }, []);

  const openSector = useCallback((sectorNode) => {
    setActiveSectorId(sectorNode.id);
    setSelectedStock(null);
  }, []);

  const pickStock = useCallback((stockNode) => {
    setSelectedStock(stockNode);
  }, []);

  const handleSearchSelect = useCallback((stock) => {
    setActiveSectorId(stock.sectorId);
    setSelectedStock(stock);
    setQuery("");
    setFocused(false);
  }, []);

  /* ---- explore-tab treemap data ---- */
  const exploreItems = tab === "explore" ? (activeSector ? activeSector.stocks : SECTORS) : [];
  const exploreNodes = useMemo(
    () => layout(exploreItems, width, height, "weight"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [exploreItems, width, height]
  );

  /* ---- shock-tab computations ---- */
  const shockSector = SECTORS.find((s) => s.id === shockSectorId);
  const shockFraction = shockPct / 100;
  const newTotal = TOTAL_WEIGHT + shockSector.weight * shockFraction;
  const overallChangePct = newTotal - TOTAL_WEIGHT;

  const shockedSectorItems = useMemo(() => {
    return SECTORS.map((s) => {
      const rawNew = s.id === shockSectorId ? s.weight * (1 + shockFraction) : s.weight;
      const newWeight = (rawNew / newTotal) * 100;
      return { ...s, weight: newWeight, originalWeight: s.weight };
    });
  }, [shockSectorId, shockFraction, newTotal]);

  const shockNodes = useMemo(
    () => layout(shockedSectorItems, width, height, "weight"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shockedSectorItems, width, height]
  );

  const chartData = [
    { name: "Sector shock", value: +shockPct.toFixed(2) },
    { name: "Your portfolio", value: +overallChangePct.toFixed(2) },
  ];

  return (
    <div className="ci-root">
      <style>{`
        .ci-root{
          --bg-void:#0B1120;
          --bg-panel:#121A2C;
          --bg-panel-2:#161F35;
          --line:rgba(237,234,224,0.09);
          --ink:#EDEAE0;
          --ink-dim:#9CA3B8;
          --gold:#D4A24C;
          --teal:#3FA796;
          --rose:#C4554D;
          font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,sans-serif;
          background:
            radial-gradient(ellipse 900px 500px at 15% -10%, rgba(212,162,76,0.10), transparent 60%),
            radial-gradient(ellipse 700px 500px at 100% 0%, rgba(63,167,150,0.08), transparent 55%),
            var(--bg-void);
          color:var(--ink);
          min-height:100%;
          padding:28px 28px 40px;
          box-sizing:border-box;
        }
        .ci-root *{ box-sizing:border-box; }
        .ci-mono{ font-family: ui-monospace, "SF Mono", Menlo, Consolas, monospace; }
        .ci-serif{ font-family: Georgia, "Iowan Old Style", "Palatino Linotype", serif; }

        .ci-header{ display:flex; justify-content:space-between; align-items:flex-start; gap:24px; flex-wrap:wrap; margin-bottom:20px; }
        .ci-eyebrow{ font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold); font-weight:600; margin-bottom:8px; }
        .ci-title{ font-size:32px; line-height:1.15; margin:0; font-weight:600; }
        .ci-title span{ color:var(--gold); }
        .ci-subtitle{ color:var(--ink-dim); font-size:13.5px; margin-top:8px; max-width:520px; line-height:1.5; }

        .ci-search-wrap{ position:relative; width:300px; max-width:90vw; }
        .ci-search{ display:flex; align-items:center; gap:8px; background:var(--bg-panel); border:1px solid var(--line); border-radius:10px; padding:10px 12px; }
        .ci-search input{ background:transparent; border:none; outline:none; color:var(--ink); font-size:13.5px; width:100%; }
        .ci-search input::placeholder{ color:var(--ink-dim); }
        .ci-search svg{ color:var(--ink-dim); flex:none; }
        .ci-dropdown{ position:absolute; top:calc(100% + 6px); left:0; right:0; background:var(--bg-panel-2); border:1px solid var(--line); border-radius:10px; overflow:hidden; z-index:40; box-shadow:0 20px 40px rgba(0,0,0,0.4); }
        .ci-dropdown button{ display:flex; justify-content:space-between; width:100%; text-align:left; padding:10px 12px; background:none; border:none; color:var(--ink); font-size:13px; cursor:pointer; border-bottom:1px solid var(--line); }
        .ci-dropdown button:last-child{ border-bottom:none; }
        .ci-dropdown button:hover{ background:rgba(212,162,76,0.10); }
        .ci-dropdown .dim{ color:var(--ink-dim); font-family: ui-monospace, monospace; font-size:12px; }

        .ci-tabs{ display:flex; gap:6px; background:var(--bg-panel); border:1px solid var(--line); padding:4px; border-radius:10px; width:max-content; margin-bottom:16px; }
        .ci-tab{ padding:7px 14px; border-radius:7px; font-size:12.5px; font-weight:600; border:none; background:transparent; color:var(--ink-dim); cursor:pointer; display:flex; align-items:center; gap:6px; }
        .ci-tab.active{ background:linear-gradient(180deg, rgba(212,162,76,0.22), rgba(212,162,76,0.10)); color:var(--gold); }

        .ci-breadcrumb{ display:flex; align-items:center; gap:6px; font-size:12.5px; color:var(--ink-dim); margin-bottom:12px; min-height:20px; }
        .ci-breadcrumb button{ background:none; border:none; color:var(--ink-dim); cursor:pointer; display:flex; align-items:center; gap:4px; padding:2px 4px; border-radius:5px; }
        .ci-breadcrumb button:hover{ color:var(--gold); background:rgba(212,162,76,0.08); }
        .ci-breadcrumb .current{ color:var(--ink); font-weight:600; }

        .ci-grid{ display:grid; grid-template-columns:1fr 320px; gap:18px; align-items:start; }
        @media(max-width:920px){ .ci-grid{ grid-template-columns:1fr; } }

        .ci-map-panel{ background:var(--bg-panel); border:1px solid var(--line); border-radius:14px; padding:10px; position:relative; }
        .ci-map-canvas{ position:relative; width:100%; height:560px; border-radius:8px; overflow:hidden;
          background-image:
            linear-gradient(rgba(237,234,224,0.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(237,234,224,0.035) 1px, transparent 1px);
          background-size:26px 26px;
        }
        @media(max-width:600px){ .ci-map-canvas{ height:440px; } }

        .ci-tile{ position:absolute; border-radius:6px; border:1px solid rgba(11,17,32,0.55);
          transition: left 480ms cubic-bezier(.22,1,.36,1), top 480ms cubic-bezier(.22,1,.36,1),
                      width 480ms cubic-bezier(.22,1,.36,1), height 480ms cubic-bezier(.22,1,.36,1),
                      opacity 300ms ease, transform 200ms ease, box-shadow 200ms ease;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.03);
        }
        .ci-tile:hover{ transform:translateY(-2px); box-shadow:0 8px 18px rgba(0,0,0,0.35), inset 0 0 0 1px rgba(255,255,255,0.08); z-index:5; }
        .ci-tile:focus-visible{ outline:2px solid var(--ink); outline-offset:2px; z-index:6; }
        .ci-tile-inner{ padding:8px 9px; height:100%; display:flex; flex-direction:column; justify-content:flex-end; overflow:hidden; }
        .ci-tile-name{ font-size:12px; font-weight:700; color:#0B1120; line-height:1.2; text-shadow:0 1px 0 rgba(255,255,255,0.15); display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
        .ci-tile-sub{ font-family: ui-monospace, monospace; font-size:11px; color:rgba(11,17,32,0.72); margin-top:2px; }

        .ci-side{ display:flex; flex-direction:column; gap:14px; }
        .ci-card{ background:var(--bg-panel); border:1px solid var(--line); border-radius:14px; padding:18px; }
        .ci-card h3{ margin:0 0 4px; font-size:14px; }
        .ci-card .label{ font-size:10.5px; letter-spacing:0.1em; text-transform:uppercase; color:var(--ink-dim); margin-bottom:4px; }
        .ci-card .big{ font-family: ui-monospace, monospace; font-size:26px; font-weight:600; color:var(--gold); }
        .ci-row{ display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px dashed var(--line); font-size:13px; }
        .ci-row:last-child{ border-bottom:none; }
        .ci-row .k{ color:var(--ink-dim); }
        .ci-row .v{ font-family: ui-monospace, monospace; font-weight:600; }
        .ci-close{ background:none; border:none; color:var(--ink-dim); cursor:pointer; padding:4px; border-radius:6px; }
        .ci-close:hover{ color:var(--ink); background:rgba(255,255,255,0.06); }
        .ci-empty{ color:var(--ink-dim); font-size:13px; line-height:1.6; }
        .ci-swatch{ width:10px; height:10px; border-radius:3px; display:inline-block; margin-right:7px; vertical-align:middle; }

        .ci-legend{ display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; }
        .ci-legend-item{ display:flex; align-items:center; font-size:11px; color:var(--ink-dim); background:var(--bg-panel-2); border:1px solid var(--line); padding:4px 8px; border-radius:20px; }

        .ci-shock-chips{ display:flex; flex-wrap:wrap; gap:6px; margin:10px 0 14px; }
        .ci-chip{ font-size:11.5px; padding:6px 10px; border-radius:20px; border:1px solid var(--line); background:var(--bg-panel-2); color:var(--ink-dim); cursor:pointer; display:flex; align-items:center; gap:6px; }
        .ci-chip.active{ color:var(--ink); border-color:currentColor; }

        .ci-slider{ width:100%; margin:14px 0 6px; accent-color:var(--gold); }
        .ci-slider-labels{ display:flex; justify-content:space-between; font-size:10.5px; color:var(--ink-dim); font-family: ui-monospace, monospace; }
        .ci-presets{ display:flex; gap:6px; margin-top:12px; flex-wrap:wrap; }
        .ci-preset{ font-size:11px; padding:5px 9px; border-radius:7px; border:1px solid var(--line); background:var(--bg-panel-2); color:var(--ink-dim); cursor:pointer; font-family:ui-monospace,monospace; }
        .ci-preset:hover{ color:var(--ink); border-color:var(--gold); }

        .ci-impact-sentence{ font-size:13px; line-height:1.6; color:var(--ink-dim); margin-top:10px; }
        .ci-impact-sentence b{ color:var(--ink); }

        .ci-footer{ margin-top:22px; color:var(--ink-dim); font-size:11px; line-height:1.6; border-top:1px solid var(--line); padding-top:14px; }
      `}</style>

      {/* HEADER */}
      <div className="ci-header">
        <div>
          <div className="ci-eyebrow">Nifty LargeMidcap 250 · corporate ownership map</div>
          <h1 className="ci-title ci-serif">
            Corporate India, <span>mapped</span>
          </h1>
          <p className="ci-subtitle">
            Every rupee you put into the index fund is split across 250 real, working
            companies. This is that split — sector by sector, stock by stock, down to
            the paisa.
          </p>
        </div>

        <div className="ci-search-wrap">
          <div className="ci-search">
            <Search size={15} />
            <input
              placeholder="Find a stock — try “Reliance”"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 120)}
            />
            {query && (
              <button className="ci-close" onClick={() => setQuery("")}>
                <X size={14} />
              </button>
            )}
          </div>
          {focused && matches.length > 0 && (
            <div className="ci-dropdown">
              {matches.map((m) => (
                <button key={m.id} onMouseDown={() => handleSearchSelect(m)}>
                  <span>{m.name}</span>
                  <span className="dim">{fmt(m.weight)}%</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* TABS */}
      <div className="ci-tabs">
        <button
          className={`ci-tab ${tab === "explore" ? "active" : ""}`}
          onClick={() => setTab("explore")}
        >
          <Compass size={14} /> Explore
        </button>
        <button
          className={`ci-tab ${tab === "shock" ? "active" : ""}`}
          onClick={() => setTab("shock")}
        >
          <SlidersHorizontal size={14} /> Sector Shock Simulator
        </button>
      </div>

      {tab === "explore" ? (
        <>
          <div className="ci-breadcrumb">
            <button onClick={goHome}>
              <Home size={12} /> Corporate India
            </button>
            {activeSector && (
              <>
                <span>/</span>
                <span className="current">{activeSector.name}</span>
              </>
            )}
          </div>

          <div className="ci-grid">
            <div className="ci-map-panel">
              {activeSector && (
                <div style={{ padding: "6px 6px 10px" }}>
                  <button
                    onClick={goHome}
                    style={{
                      background: "none",
                      border: "none",
                      color: "var(--ink-dim)",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 12.5,
                    }}
                  >
                    <ArrowLeft size={13} /> Back to all sectors
                  </button>
                </div>
              )}
              <div className="ci-map-canvas" ref={containerRef}>
                {exploreNodes.map((n) => (
                  <Tile
                    key={n.id || n.name}
                    node={n}
                    isStockLevel={!!activeSector}
                    dimmed={
                      selectedStock ? selectedStock.id !== (n.id || n.name) && !!activeSector : false
                    }
                    onClick={activeSector ? pickStock : openSector}
                  />
                ))}
              </div>
              {!activeSector && (
                <div className="ci-legend">
                  {SECTORS.map((s) => (
                    <div className="ci-legend-item" key={s.id}>
                      <span className="ci-swatch" style={{ background: s.color }} />
                      {s.name} · {fmt(s.weight, 1)}%
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SIDE PANEL */}
            <div className="ci-side">
              {selectedStock ? (
                <div className="ci-card">
                  <div className="label">Deep dive</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <h3>{selectedStock.name}</h3>
                    <button className="ci-close" onClick={() => setSelectedStock(null)}>
                      <X size={15} />
                    </button>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--ink-dim)", marginBottom: 10 }}>
                    <span className="ci-swatch" style={{ background: selectedStock.color }} />
                    {selectedStock.sectorName}
                  </div>

                  <div className="label" style={{ marginTop: 8 }}>Index weight</div>
                  <div className="big">{fmt(selectedStock.weight)}%</div>

                  <div style={{ marginTop: 14 }}>
                    <div className="ci-row">
                      <span className="k">Per ₹100 invested</span>
                      <span className="v">₹{fmt(selectedStock.weight)}</span>
                    </div>
                    <div className="ci-row">
                      <span className="k">In paise, per ₹100</span>
                      <span className="v">{fmtInt(selectedStock.weight * 100)}p</span>
                    </div>
                    <div className="ci-row">
                      <span className="k">Per ₹10,000 invested</span>
                      <span className="v">₹{fmt((selectedStock.weight / 100) * 10000, 0)}</span>
                    </div>
                    <div className="ci-row">
                      <span className="k">Per ₹1,00,000 invested</span>
                      <span className="v">₹{fmt((selectedStock.weight / 100) * 100000, 0)}</span>
                    </div>
                  </div>
                </div>
              ) : activeSector ? (
                <div className="ci-card">
                  <div className="label">Sector</div>
                  <h3>{activeSector.name}</h3>
                  <p className="ci-empty">{activeSector.blurb}</p>
                  <div className="ci-row">
                    <span className="k">Weight in index</span>
                    <span className="v">{fmt(activeSector.weight)}%</span>
                  </div>
                  <div className="ci-row">
                    <span className="k">Constituents shown</span>
                    <span className="v">{activeSector.stocks.length}</span>
                  </div>
                  <p className="ci-empty" style={{ marginTop: 10 }}>
                    Tap any tile to see exactly how many paise of every ₹100 you invest
                    lands in that company.
                  </p>
                </div>
              ) : (
                <div className="ci-card">
                  <div className="label">Overview</div>
                  <h3>You own a slice of all of this</h3>
                  <p className="ci-empty" style={{ marginTop: 6 }}>
                    An index fund tracking this benchmark spreads your money across{" "}
                    <b style={{ color: "var(--ink)" }}>{SECTORS.length} sectors</b> and{" "}
                    <b style={{ color: "var(--ink)" }}>{ALL_STOCKS.length}+ companies</b>{" "}
                    shown here. Click a sector to zoom in, then a company for its exact
                    rupee-and-paise share.
                  </p>
                  <div className="ci-row">
                    <span className="k">Largest sector</span>
                    <span className="v">{SECTORS[0].name}</span>
                  </div>
                  <div className="ci-row">
                    <span className="k">Largest single stock</span>
                    <span className="v">{ALL_STOCKS.sort((a, b) => b.weight - a.weight)[0].name}</span>
                  </div>
                </div>
              )}

              <div className="ci-card">
                <div className="label" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Info size={12} /> How to read this
                </div>
                <p className="ci-empty">
                  Tile area is proportional to index weight. Sector view shows the
                  economy&apos;s shape at a glance; drill into a sector to see exactly which
                  companies make it up.
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="ci-grid">
            <div className="ci-map-panel">
              <div className="ci-map-canvas" ref={containerRef}>
                {shockNodes.map((n) => {
                  const isShocked = n.id === shockSectorId;
                  let tone = n.color;
                  if (isShocked) {
                    const t = Math.min(Math.abs(shockPct) / 30, 1);
                    tone = d3.interpolateRgb(
                      n.color,
                      shockPct < 0 ? "#C4554D" : "#3FA796"
                    )(0.35 + t * 0.55);
                  }
                  return (
                    <Tile
                      key={n.id}
                      node={n}
                      tone={tone}
                      dimmed={!isShocked}
                      onClick={(node) => setShockSectorId(node.id)}
                    />
                  );
                })}
              </div>
            </div>

            <div className="ci-side">
              <div className="ci-card">
                <div className="label">Simulate a market event</div>
                <h3>Choose a sector to shock</h3>
                <div className="ci-shock-chips">
                  {SECTORS.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setShockSectorId(s.id)}
                      className={`ci-chip ${shockSectorId === s.id ? "active" : ""}`}
                      style={{ color: shockSectorId === s.id ? s.color : undefined }}
                    >
                      <span className="ci-swatch" style={{ background: s.color }} />
                      {s.name}
                    </button>
                  ))}
                </div>

                <div className="label" style={{ marginTop: 4 }}>
                  {shockSector.name} moves by
                </div>
                <div className="big" style={{ color: shockPct < 0 ? "var(--rose)" : "var(--teal)" }}>
                  {shockPct > 0 ? "+" : ""}
                  {shockPct}%
                </div>
                <input
                  className="ci-slider"
                  type="range"
                  min={-30}
                  max={30}
                  step={1}
                  value={shockPct}
                  onChange={(e) => setShockPct(+e.target.value)}
                />
                <div className="ci-slider-labels">
                  <span>-30%</span>
                  <span>0</span>
                  <span>+30%</span>
                </div>
                <div className="ci-presets">
                  {[-20, -15, -10, 10, 15, 20].map((p) => (
                    <button key={p} className="ci-preset" onClick={() => setShockPct(p)}>
                      {p > 0 ? "+" : ""}
                      {p}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="ci-card">
                <div className="label">Impact on your diversified index</div>
                <ResponsiveContainer width="100%" height={130}>
                  <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 20, top: 6, bottom: 0 }}>
                    <XAxis type="number" domain={[-32, 32]} hide />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={92}
                      tick={{ fill: "#9CA3B8", fontSize: 11.5 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <ReferenceLine x={0} stroke="rgba(237,234,224,0.25)" />
                    <Bar dataKey="value" radius={[4, 4, 4, 4]} barSize={20}>
                      {chartData.map((d, i) => (
                        <Cell key={i} fill={d.value < 0 ? "#C4554D" : "#3FA796"} />
                      ))}
                      <LabelList
                        dataKey="value"
                        position="right"
                        formatter={(v) => `${v > 0 ? "+" : ""}${fmt(v)}%`}
                        fill="#EDEAE0"
                        fontSize={11.5}
                        fontFamily="ui-monospace, monospace"
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
                <div className="ci-impact-sentence">
                  {shockSector.name} is{" "}
                  <b>{fmt(shockSector.weight, 1)}%</b> of the index. A{" "}
                  <b>
                    {shockPct > 0 ? "+" : ""}
                    {shockPct}%
                  </b>{" "}
                  move there shifts your whole diversified portfolio by just{" "}
                  <b style={{ color: overallChangePct < 0 ? "var(--rose)" : "var(--teal)" }}>
                    {overallChangePct > 0 ? "+" : ""}
                    {fmt(overallChangePct)}%
                  </b>
                  {overallChangePct < 0 ? (
                    <> — that&apos;s diversification absorbing the shock.</>
                  ) : (
                    <> — one sector rallying only lifts the whole boat a little.</>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="ci-footer">
        Illustrative sector and stock weights for demonstration purposes only — not
        live index data or investment advice. Built as a concept exploration of what
        an index fund actually owns.
      </div>
    </div>
  );
}