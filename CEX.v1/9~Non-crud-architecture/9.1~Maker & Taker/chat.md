# Maker & Taker in CEX

## 1. Maker — Liquidity provide karta hai

Maker woh hota hai jo aise limit order place karta hai jo immediately execute nahi hota, balki Order Book mein wait karta hai.

### Example: BTC ka current Order Book

**SELL ORDERS (Asks)**

| Price | Quantity |
|---:|---:|
| $82,900 | 2 BTC |
| $82,850 | 1.5 BTC |

**BUY ORDERS (Bids)**

| Price | Quantity |
|---:|---:|
| $82,800 | 3 BTC |
| $82,750 | 2 BTC |

Tum ek limit buy order place karte ho:

- **Price:** $82,820
- **Quantity:** 1 BTC

Kyunki lowest sell price $82,850 hai, tumhara order immediately execute nahi hoga.

Ye order Buy Order Book mein add ho jayega.

<badge color="success">Maker</badge>

Tumne liquidity add ki.

---

## 2. Taker — Liquidity consume karta hai

Taker woh hota hai jo existing Order Book ke orders ke against trade execute karta hai.

### Example

Order Book mein:

| Sell Price | Quantity |
|---:|---:|
| $82,850 | 1.5 BTC |
| $82,900 | 2 BTC |

Tum market buy order place karte ho:

- **Quantity:** 1 BTC

Tumhara order existing $82,850 wale sell order se match ho jayega.

<badge color="info">Taker</badge>

Tumne existing liquidity consume ki.

---

## 3. Maker vs Taker — Difference

| Feature | Maker | Taker |
|:---|:---|:---|
| **Order** | Book mein add hota hai | Existing order se match |
| **Liquidity** | Adds | Removes |
| **Execution** | Wait kar sakta hai | Usually immediate |
| **Example** | Resting limit order | Market order |

---

## Important: Har limit order Maker nahi hota!

Agar tum limit buy $82,900 par place karte ho aur existing seller $82,850 par available hai, toh tumhara order immediately execute ho sakta hai.

Is case mein tum Taker ho.