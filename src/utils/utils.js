export const RAW_SECTORS = [
  {
    id: "financials",
    name: "Financial Services",
    color: "#D4A24C",
    blurb: "Banks, NBFCs & insurers — the plumbing of the economy.",
    stocks: [
      { name: "HDFC Bank", weight: 9.5 },
      { name: "ICICI Bank", weight: 8.0 },
      { name: "Kotak Mahindra Bank", weight: 3.0 },
      { name: "Axis Bank", weight: 2.8 },
      { name: "State Bank of India", weight: 2.6 },
      { name: "Bajaj Finance", weight: 2.4 },
      { name: "Bajaj Finserv", weight: 1.5 },
      { name: "SBI Life Insurance", weight: 1.2 },
      { name: "Cholamandalam Investment", weight: 1.0 },
      { name: "Shriram Finance", weight: 1.0 },
    ],
  },
  {
    id: "it",
    name: "Information Technology",
    color: "#3FA796",
    blurb: "India's global services export engine.",
    stocks: [
      { name: "Infosys", weight: 5.0 },
      { name: "Tata Consultancy Services", weight: 4.2 },
      { name: "HCL Technologies", weight: 1.8 },
      { name: "Wipro", weight: 1.0 },
      { name: "Tech Mahindra", weight: 0.7 },
      { name: "Persistent Systems", weight: 0.3 },
    ],
  },
  {
    id: "energy",
    name: "Oil, Gas & Energy",
    color: "#C4554D",
    blurb: "Refining, exploration and fuel distribution.",
    stocks: [
      { name: "Reliance Industries", weight: 7.5 },
      { name: "ONGC", weight: 1.0 },
      { name: "Bharat Petroleum", weight: 0.7 },
      { name: "GAIL India", weight: 0.5 },
      { name: "Indian Oil Corporation", weight: 0.3 },
    ],
  },
  {
    id: "fmcg",
    name: "Fast Moving Consumer Goods",
    color: "#7C9CBF",
    blurb: "What ends up in a billion Indian kitchens.",
    stocks: [
      { name: "Hindustan Unilever", weight: 3.0 },
      { name: "ITC", weight: 2.8 },
      { name: "Nestle India", weight: 1.0 },
      { name: "Britannia Industries", weight: 0.6 },
      { name: "Tata Consumer Products", weight: 0.4 },
      { name: "Dabur India", weight: 0.2 },
    ],
  },
  {
    id: "auto",
    name: "Automobile & Ancillaries",
    color: "#B58B5F",
    blurb: "Cars, tractors, two-wheelers and the parts behind them.",
    stocks: [
      { name: "Tata Motors", weight: 2.2 },
      { name: "Maruti Suzuki India", weight: 2.0 },
      { name: "Mahindra & Mahindra", weight: 2.0 },
      { name: "Bajaj Auto", weight: 1.0 },
      { name: "Eicher Motors", weight: 0.5 },
      { name: "Hero MotoCorp", weight: 0.3 },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare & Pharma",
    color: "#8E7CC3",
    blurb: "Generics, hospitals and speciality manufacturing.",
    stocks: [
      { name: "Sun Pharmaceutical", weight: 1.8 },
      { name: "Cipla", weight: 0.9 },
      { name: "Apollo Hospitals", weight: 0.9 },
      { name: "Dr. Reddy's Laboratories", weight: 0.8 },
      { name: "Divi's Laboratories", weight: 0.6 },
      { name: "Max Healthcare", weight: 0.5 },
      { name: "Lupin", weight: 0.5 },
    ],
  },
  {
    id: "capital-goods",
    name: "Capital Goods & Infra",
    color: "#5B8C5A",
    blurb: "Engineering, defence electronics and heavy machinery.",
    stocks: [
      { name: "Larsen & Toubro", weight: 3.5 },
      { name: "Siemens India", weight: 0.8 },
      { name: "Bharat Electronics", weight: 0.7 },
      { name: "ABB India", weight: 0.5 },
      { name: "Cummins India", weight: 0.5 },
    ],
  },
  {
    id: "metals",
    name: "Metals & Mining",
    color: "#A9A9A9",
    blurb: "Steel, aluminium and the raw material cycle.",
    stocks: [
      { name: "Tata Steel", weight: 1.2 },
      { name: "JSW Steel", weight: 1.0 },
      { name: "Hindalco Industries", weight: 0.9 },
      { name: "Vedanta", weight: 0.5 },
      { name: "Adani Enterprises", weight: 0.4 },
    ],
  },
  {
    id: "telecom",
    name: "Telecom",
    color: "#4A7FA7",
    blurb: "Towers, spectrum and the mobile data boom.",
    stocks: [
      { name: "Bharti Airtel", weight: 3.5 },
      { name: "Vodafone Idea", weight: 0.3 },
      { name: "Indus Towers", weight: 0.2 },
    ],
  },
  {
    id: "power",
    name: "Power & Utilities",
    color: "#C98A3B",
    blurb: "Generation, transmission and the energy transition.",
    stocks: [
      { name: "NTPC", weight: 1.2 },
      { name: "Power Grid Corporation", weight: 1.0 },
      { name: "Tata Power", weight: 0.5 },
      { name: "Adani Power", weight: 0.3 },
    ],
  },
  {
    id: "cement",
    name: "Cement & Construction Materials",
    color: "#9C7A54",
    blurb: "The literal foundation of India's infrastructure build-out.",
    stocks: [
      { name: "UltraTech Cement", weight: 1.2 },
      { name: "Ambuja Cements", weight: 0.5 },
      { name: "Shree Cement", weight: 0.3 },
    ],
  },
  {
    id: "consumer-durables",
    name: "Consumer Durables & Retail",
    color: "#B98BA0",
    blurb: "Jewellery, paints and the organised retail shift.",
    stocks: [
      { name: "Titan Company", weight: 1.0 },
      { name: "Asian Paints", weight: 0.6 },
      { name: "Avenue Supermarts", weight: 0.4 },
    ],
  },
  {
    id: "chemicals",
    name: "Chemicals & Others",
    color: "#7A9E7E",
    blurb: "Speciality chemicals and agro-inputs.",
    stocks: [
      { name: "Pidilite Industries", weight: 0.5 },
      { name: "SRF", weight: 0.3 },
      { name: "UPL", weight: 0.2 },
    ],
  },
];

export const SECTORS = RAW_SECTORS.map((s) => {
  const weight = +s.stocks.reduce((a, b) => a + b.weight, 0).toFixed(2);
  const stocks = s.stocks
    .map((st) => ({
      ...st,
      id: `${s.id}::${st.name}`,
      sectorId: s.id,
      sectorName: s.name,
      color: s.color,
    }))
    .sort((a, b) => b.weight - a.weight);
  return { ...s, weight, stocks };
});

export const fmt = (n, d = 2) => n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d });
export const fmtInt = (n) => Math.round(n).toLocaleString("en-IN");


export const  Tile = ({ node, onClick, dimmed, tone, isStockLevel, tabIndex = 0 }) => {
  const w = node.x1 - node.x0;
  const h = node.y1 - node.y0;
  const showLabel = w > 58 && h > 26;
  const showSub = w > 92 && h > 46;
  const rupees = (node.weight / 100) * 100; // per ₹100

  return (
    <div
      role="button"
      tabIndex={tabIndex}
      onClick={() => onClick && onClick(node)}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && onClick) onClick(node);
      }}
      title={`${node.name} — ${fmt(node.weight)}% of index`}
      className="ci-tile"
      style={{
        left: node.x0,
        top: node.y0,
        width: Math.max(w, 0),
        height: Math.max(h, 0),
        background: tone || node.color,
        opacity: dimmed ? 0.38 : 1,
        cursor: onClick ? "pointer" : "default",
      }}
    >
      <div className="ci-tile-inner">
        {showLabel && (
          <span className="ci-tile-name">{node.name}</span>
        )}
        {showSub && (
          <span className="ci-tile-sub">
            {isStockLevel ? `₹${fmt(rupees)} / ₹100` : `${fmt(node.weight)}%`}
          </span>
        )}
      </div>
    </div>
  );
}