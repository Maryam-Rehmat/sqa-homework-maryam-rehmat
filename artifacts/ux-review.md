# UX review — ask.permission.ai

**Method:** Desktop Chrome (1280×800) + mobile responsive (390×844).

## What works

- Pre-login landing clear: greeting, suggestion pills, ASK input with Shift+Enter hint.
- Streaming feedback and send/stop swap set expectations.
- Mobile pre-login: pills stack; chat input reachable.
- Pills show a loading bar while fetching; they reappear on reload or when chat clears.

## What's rough

1. **No new-user walkthrough** — after register/login, user lands on Permission Agent with new pills: "Check MY ASK Balance," "Best way to earn ASK today," "Help me maximize my rewards," "Withdraw ASK Tokens." Pre-login pills were educational ("What is Permission," etc.). No tour of Wallet, Referrals, or Data Enrichment Hub.
2. **No authenticated conversation history** — after logout/login, the previous chat isn't available and there's no visible history or previous thread in the sidebar. Pre-login chat is also lost after signup.
3. **Referrals breaks on mobile only** — desktop `/referrals` fine; at 390×844 footer overlaps Share/Download under "Download Your Share Image"; chat FAB adds overlap.
4. **Auth pages inconsistent** — login wordmark top-left; forgot password icon only; signup centered logo + back arrow. No required-field markers; validation on submit only.

## Prioritized improvements

### 1. Fix mobile referrals layout
**Observation:** Footer obscures Share/Download CTAs on mobile; desktop unaffected.  
**Why it matters:** Objectively broken mobile experience on a growth feature users share from phones.  
**Change:** Bottom padding on content; footer below fold; reposition chat FAB.

### 2. Add new-user walkthrough after signup
**Observation:** After register/login, user lands on Permission Agent with transactional pills (balance, earn, withdraw) — no walkthrough of the app or what changed from pre-login.  
**Why it matters:** New user has an account but may not discover wallet, referrals, or why logged-in differs from anonymous chat.  
**Change:** Lightweight first-use tour of main features and one clear next action.

### 3. Preserve or clarify authenticated conversation history
**Observation:** Logged-in conversations aren't available after returning — refresh, close browser, or logout/login starts fresh. No visible history UI; agent confirmed no prior thread access.  
**Why it matters:** Authenticated users expect to continue where they left off, not restart and lose context.  
**Change:** Persist and surface recent threads for logged-in users — or clearly communicate that conversations are temporary before context is lost.
