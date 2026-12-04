// Real creator records only. Addresses are set only after the owner confirms them.
export type Creator = {
  demo: boolean;
  id: string;
  name: string;
  handle: string;
  category: string;
  bio: string;
  address: string | null;
  emoji: string;
  socials: { label: string; url: string }[];
};

export const giftTiers = [
  { id: "semilla", name: "Semilla", emoji: "🌱", amount: "1" },
  { id: "flor", name: "Flor", emoji: "🌸", amount: "5" },
  { id: "arbol", name: "Árbol", emoji: "🌳", amount: "20" },
  { id: "bosque", name: "Bosque", emoji: "🌲", amount: "100" },
];

export const creators: Creator[] = [
  {
    demo: false,
    id: "maydarrell",
    name: "MayDarrell",
    handle: "@maydarrell",
    category: "Desarrollo Web3 · Mobile",
    bio: "Fernando May Fuentes, ingeniero en Telemática (IPN UPIITA) y desarrollador mobile y full-stack en Ciudad de México. Construye en Web3 con Stellar, Solidity y Rust; parte de Code Garden Collective.",
    address: "GDPOP72P4YKSS5MRVO5QRU2EN5DBVWKO572WJZ4BX4DZVHS6CE55BPEX",
    emoji: "🧑‍💻",
    socials: [
      { label: "X @fmayf130", url: "https://x.com/fmayf130" },
      { label: "LinkedIn", url: "https://linkedin.com/in/fernandomay" },
      { label: "GitHub", url: "https://github.com/FernandoMay" },
      { label: "Devfolio", url: "https://devfolio.co/@maydarrell" },
      { label: "DoraHacks", url: "https://dorahacks.io/builder/maydarrell" },
      { label: "Devpost", url: "https://devpost.com/fmay130" },
    ],
  },
];
export const promos: { brand: string; title: string; desc: string; reward: string; ends: string }[] = [];
export const hackathons: { name: string; prize: number; status: string; date: string; tracks: string[]; escrow: boolean }[] = [];
