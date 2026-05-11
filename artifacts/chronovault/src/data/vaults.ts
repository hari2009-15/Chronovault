export const VAULTS = [
  {
    id: 1,
    codename: "Genesis Lock",
    password: "GENESIS",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-01",
    theme: { accent: "#f6c411", bg: "#0d1117" },
    loreText: "The first seal. The origin of all that is locked."
  },
  {
    id: 2,
    codename: "Neon Cipher",
    password: "NEON",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-02",
    theme: { accent: "#00ffcc", bg: "#0a0f1a" },
    loreText: "Electric secrets pulse through neon veins."
  },
  {
    id: 3,
    codename: "Titan Core",
    password: "TITAN",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-03",
    theme: { accent: "#ff8c00", bg: "#1a0d00" },
    loreText: "The heart of the machine. Heavy. Unyielding."
  },
  {
    id: 4,
    codename: "Echo Sector",
    password: "ECHO",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-04",
    theme: { accent: "#7c3aed", bg: "#0d0d1a" },
    loreText: "Signals repeat forever in the echo chamber."
  },
  {
    id: 5,
    codename: "Crimson Relay",
    password: "CRIMSON",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-05",
    theme: { accent: "#f33538", bg: "#1a0808" },
    loreText: "Red means stop. Or does it mean go? Find out."
  },
  {
    id: 6,
    codename: "Frozen Circuit",
    password: "FROZEN",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-06",
    theme: { accent: "#00d4ff", bg: "#080f1a" },
    loreText: "Cold logic. Absolute zero. Nothing moves here."
  },
  {
    id: 7,
    codename: "Obsidian Protocol",
    password: "OBSIDIAN",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-07",
    theme: { accent: "#8b5cf6", bg: "#0d0a1a" },
    loreText: "Dark matter. Darker intentions."
  },
  {
    id: 8,
    codename: "Quantum Chamber",
    password: "QUANTUM",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-08",
    theme: { accent: "#10b981", bg: "#041a0f" },
    loreText: "Simultaneously locked and unlocked until observed."
  },
  {
    id: 9,
    codename: "Zero Hour",
    password: "ZEROHOUR",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-09",
    theme: { accent: "#f59e0b", bg: "#1a1200" },
    loreText: "Time is almost up. The countdown begins."
  },
  {
    id: 10,
    codename: "Chrono Prime",
    password: "CHRONOPRIME",
    clueUrl: "https://drive.google.com/drive/folders/1clue-vault-10",
    theme: { accent: "#f6c411", bg: "#111a1e" },
    loreText: "The final vault. The source of all time itself."
  }
];

export type Vault = typeof VAULTS[0];
