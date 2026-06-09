import { AiOutlineStock } from "react-icons/ai";
import { IoFlaskOutline } from "react-icons/io5";
import COLORS from "./colors";

export const barData = [28, 42, 35, 48, 70, 58, 80, 72, 85, 60, 50];

export const wizards = [
  {
    id: "83ca5597…e04457",
    first: "(None)",
    last: "Mrs Skower",
    elixirs: ["Mrs Skower's All-Purpose Magical Moss Remover"],
  },
  {
    id: "f47ac10b…89d4a1",
    first: "Severus",
    last: "Snape",
    elixirs: ["Veritaserum", "Wolfsbane Potion"],
  },
  {
    id: "942e4317…023d9a",
    first: "Nicolas",
    last: "Flamel",
    elixirs: ["Elixir of Life"],
  },
  { id: "6b268822…f08e12", first: "Luna", last: "Lovegood", elixirs: [] },
];

export const elixirColors = {
  "Mrs Skower's All-Purpose Magical Moss Remover": {
    bg: COLORS.bgActive,
    text: COLORS.gold,
    border: "#EE98001A",
  },
  Veritaserum: {
    bg: "#A078FF33",
    text: COLORS.purple,
    border: "#A078FF33",
  },
  "Wolfsbane Potion": {
    bg: "#A078FF33",
    text: COLORS.purple,
    border: "#A078FF33",
  },
  "Elixir of Life": {
    bg: COLORS.bgActive,
    text: COLORS.gold,
    border: "#EE98001A",
  },
};

export const donutData = [
  { label: "Alchemists", pct: 45, color: "#D0BCFF" },
  { label: "Transmuters", pct: 30, color: "#FFB95F" },
  { label: "Conjurers", pct: 25, color: "#BCC7DE" },
];

export const statsData = [
  {
    label: "Total Registered Wizards",
    val: "1,248",
    icon: <AiOutlineStock />,
    sub: " +4% from last moon",
    subColor: "#FFB95F",
    valColor: "#D0BCFF",
  },
  {
    label: "Active Elixirs",
    val: "856",
    icon: <IoFlaskOutline />,
    sub: " 26 new formulas registered",
    subColor: "#FFB95F",
    valColor: "#FFB95F",
  },
  {
    label: "Pending Verifications",
    val: "12",
    icon: "!",
    sub: " Requires High-Council approval",
    subColor: "#FFB4AB",
    valColor: "#FFB4AB",
  },
];
