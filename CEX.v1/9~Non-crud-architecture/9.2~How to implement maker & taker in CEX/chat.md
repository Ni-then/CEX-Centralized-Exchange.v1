## 1. Tumhare Order Book mein already orders hain

Maan lo SELL side par ye orders hain:

| Seller | Price | Quantity |
|:---:|---:|---:|
| A | ₹100 | 5 |
| B | ₹101 | 3 |
| C | ₹102 | 4 |

Ab ek buyer aata hai aur kehta hai:

> "Mujhe ₹102 tak ke price par 7 coins khareedne hain."

---

## 2. Matching Engine kya karega?

Matching engine automatically sabse saste seller se start karega.

### Incoming Buy Order

| Details | Value |
|:---|---:|
| **Price limit** | ₹102 |
| **Quantity** | 7 coins |

### Step 1 — Seller A

| Details | Quantity |
|:---|---:|
| Available | 5 coins |
| **Executed** | **5 coins** |

<badge color="success">Seller A completely filled</badge>

### Step 2 — Seller B

| Details | Quantity |
|:---|---:|
| Available | 3 coins |
| **Executed** | **2 coins** |

<badge color="success">Buyer order completely filled</badge>

### Final result

| Details | Quantity |
|:---|---:|
| **Buyer received** | **7 coins** |
| Seller A remaining | 0 coins |
| Seller B remaining | 1 coin |
| Seller C remaining | 4 coins |

---

## 3. Ab important question: FIFO kya hai?

FIFO = First In, First Out.

Maan lo same price par 3 sellers hain:

| Seller | Price | Order placed |
|:---:|---:|:---:|
| A | ₹100 | 10:00 AM |
| B | ₹100 | 10:02 AM |
| C | ₹100 | 10:05 AM |

Ab buyer ₹100 par 2 coins khareedna chahta hai.

Toh matching engine:

1. Pehle A ka order execute karega.
2. Phir B ka order execute karega.
3. C ka order abhi touch nahi karega.

**Kyun?** Kyunki A ne sabse pehle order place kiya tha.

---

## 4. Tumhe apne CEX mein kya logic likhna hai?

Basic matching engine ka logic:

1. Incoming BUY order aaye toh SELL order book check karo.
2. Sabse lowest selling price se start karo.
3. Agar price buyer ki limit ke andar hai, trade execute karo.
4. Quantity update karo.
5. Agar buyer ki quantity abhi bhi remaining hai, next seller par jao.
6. Agar match nahi milta aur order limit order hai, remaining quantity BUY order book mein add kar do.

SELL order ke liye iska reverse hoga.