# Dungeon Loot Shop — App Specification

A showcase app demonstrating RevenueCat's **Virtual Currency** feature, themed as a fantasy RPG item shop. Built as a tutorial for a YouTube video.

## App Overview

**Concept:** Players purchase **Gems** (virtual currency) with real money via in-app purchases, then spend them on weapons, armor, and potions in a dungeon shop.

**Demonstrates the full RevenueCat Virtual Currency lifecycle:**
1. Buy currency via IAP → balance auto-credited by RevenueCat
2. Read balance via SDK (`getVirtualCurrencies()`)
3. Spend currency on items via RevenueCat Transaction API

**Target:** iOS (primary), Android (secondary). No web support needed.

---

## Screens & Navigation

Uses Expo Router with bottom tab navigation (3 tabs):

### 1. Shop (main tab)

- Header shows gem balance (pulled from `Purchases.getVirtualCurrencies()`)
- Grid of item cards (2 columns)
- Each card: emoji icon, item name, rarity badge, diamond price
- Tapping a card opens a purchase confirmation bottom sheet
- On confirm: calls backend to spend gems via RevenueCat Transaction API
- On success: item added to inventory, balance refreshes, success animation
- Items the user already owns are marked as "Owned"

### 2. Buy Gems (second tab)

- List of gem packages (RevenueCat Offerings/Packages)
- Each package: gem amount, price, optional "Best Value" badge
- Tapping triggers native IAP flow via `Purchases.purchasePackage()`
- On success: balance auto-updates, brief celebration animation

### 3. Inventory (third tab)

- Grid of owned items grouped by rarity
- Empty state: "No items yet — visit the shop!"
- Each item card matches the shop card style but without price

---

## Gem Packages (RevenueCat Products)

| Package Name   | Gems | Price | Product ID  |
| -------------- | ---- | ----- | ----------- |
| Pouch of Gems  | 50   | $0.99 | `gems_50`   |
| Bag of Gems    | 200  | $2.99 | `gems_200`  |
| Chest of Gems  | 500  | $4.99 | `gems_500`  |
| Dragon's Hoard | 1500 | $9.99 | `gems_1500` |

Currency code in RevenueCat dashboard: **`GEMS`**

---

## Shop Items

### Common (gray badge)

| Item          | Emoji | Price |
| ------------- | ----- | ----- |
| Health Potion | 🧪    | 10    |
| Mana Potion   | 🔮    | 10    |
| Wooden Shield | 🛡️    | 25    |

### Rare (blue badge)

| Item         | Emoji | Price |
| ------------ | ----- | ----- |
| Fire Sword   | 🗡️    | 50    |
| Ice Staff    | 🪄    | 50    |
| Dragon Armor | ⚔️    | 75    |

### Legendary (gold badge)

| Item          | Emoji | Price |
| ------------- | ----- | ----- |
| Excalibur     | ⚡    | 150   |
| Phoenix Wings | 🔥    | 200   |
| Crown of Ages | 👑    | 300   |

Items are hardcoded in a `data/items.ts` file. No backend catalog needed.

---

## RevenueCat Integration

**SDK:** `react-native-purchases` (latest)

### Dashboard Setup

1. Create project in RevenueCat
2. Create virtual currency with code `GEMS`
3. Create consumable products (`gems_50`, `gems_200`, `gems_500`, `gems_1500`)
4. Associate each product with `GEMS` currency and correct gem amounts
5. Create an Offering containing all 4 packages

### Client-Side SDK Usage

- `Purchases.configure({ apiKey })` — on app launch
- `Purchases.getOfferings()` — fetch gem packages
- `Purchases.purchasePackage(pkg)` — buy gems
- `Purchases.getVirtualCurrencies()` — read gem balance
- `Purchases.invalidateVirtualCurrenciesCache()` — refresh after transactions

### Server-Side (Spending Gems)

Spending requires the RevenueCat REST API v2 with a **secret key**:

- **Endpoint:** `POST /v2/projects/{project_id}/customers/{customer_id}/virtual_currencies/transactions`
- **Body:** `{ "adjustments": { "GEMS": -<amount> } }`
- **This must happen from a backend** — never expose the secret key in the client
- **Tutorial approach:** use an Expo API Route (`app/api/spend+api.ts`) as a lightweight backend proxy

---

## State Management

React Context + `useReducer` (keep it simple):

- **`GemContext`** — provides `balance`, `refreshBalance()`, `spendGems(amount)`
- **`InventoryContext`** — provides `ownedItems`, `addItem(itemId)`
- Inventory persisted locally with `AsyncStorage` (items are client-side, not managed by RevenueCat)

---

## Visual Design Direction

- **Dark theme** — deep purple/slate background (`#1a1a2e`, `#16213e`)
- **Accent colors** — gold for legendary, cyan/blue for rare, gray for common, bright teal for gems
- **Cards** — rounded corners, subtle border glow based on rarity
- **Typography** — bold headers, system font (no custom fonts to keep tutorial simple)
- **Icons** — emoji for items (no asset files needed), Expo Vector Icons for UI chrome
- **Animations** — Reanimated for purchase success feedback (scale bounce)

---

## File Structure

```
app/
├── _layout.tsx              # Root layout, Purchases.configure(), providers
├── (tabs)/
│   ├── _layout.tsx          # Tab navigator with 3 tabs
│   ├── index.tsx            # Shop screen
│   ├── diamonds.tsx         # Buy Gems screen
│   └── inventory.tsx        # Inventory screen
├── api/
│   └── spend+api.ts         # Expo API route for spending gems
components/
├── ItemCard.tsx             # Shop/inventory item card
├── DiamondPackage.tsx       # Gem purchase option card
├── GemBalance.tsx           # Gem balance display header
└── PurchaseSheet.tsx        # Bottom sheet for confirming item purchase
contexts/
├── GemContext.tsx           # Gem balance state & RevenueCat integration
└── InventoryContext.tsx     # Owned items state & persistence
data/
├── items.ts                 # Hardcoded shop item definitions
constants/
├── theme.ts                 # Colors, spacing, rarity config
```

---

## User Flow (End-to-End)

1. App launches → `Purchases.configure()` → fetch balance → show Shop tab
2. User sees items but has 0 gems → taps "Buy Gems" tab
3. User picks a package → native IAP sheet → purchase completes
4. Balance updates → user navigates to Shop tab
5. User taps an item → confirmation sheet shows: "Buy Fire Sword for 50 💎?"
6. User confirms → client calls `app/api/spend+api.ts` → backend calls RevenueCat Transaction API
7. On success: item appears in Inventory, balance decreases, toast/animation confirms
8. User visits Inventory tab to see their collection

---

## Out of Scope

Keeping the tutorial focused — these are explicitly excluded:

- User authentication (use anonymous RevenueCat app user IDs)
- Subscription products
- Server-side receipt validation beyond the spend endpoint
- Web support
- Onboarding/tutorial flow
- Sound effects
