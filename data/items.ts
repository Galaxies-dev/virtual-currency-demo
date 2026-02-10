import { RarityKey } from "@/constants/theme";

export interface ShopItem {
  id: string;
  name: string;
  emoji: string;
  price: number;
  rarity: RarityKey;
}

export const shopItems: ShopItem[] = [
  // Common
  { id: "health_potion", name: "Health Potion", emoji: "🧪", price: 10, rarity: "common" },
  { id: "mana_potion", name: "Mana Potion", emoji: "🔮", price: 10, rarity: "common" },
  { id: "wooden_shield", name: "Wooden Shield", emoji: "🛡️", price: 25, rarity: "common" },
  // Rare
  { id: "fire_sword", name: "Fire Sword", emoji: "🗡️", price: 50, rarity: "rare" },
  { id: "ice_staff", name: "Ice Staff", emoji: "🪄", price: 50, rarity: "rare" },
  { id: "dragon_armor", name: "Dragon Armor", emoji: "⚔️", price: 75, rarity: "rare" },
  // Legendary
  { id: "excalibur", name: "Excalibur", emoji: "⚡", price: 150, rarity: "legendary" },
  { id: "phoenix_wings", name: "Phoenix Wings", emoji: "🔥", price: 200, rarity: "legendary" },
  { id: "crown_of_ages", name: "Crown of Ages", emoji: "👑", price: 300, rarity: "legendary" },
];
