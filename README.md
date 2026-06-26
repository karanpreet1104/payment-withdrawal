# payment-withdrawal

A Node.js backend for managing wallet withdrawals with transaction support and duplicate request protection.

## Requirements
- Node.js
- MongoDB (Needs to run as a replica set `rs0` for transactions to work)

## Setup & Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (use `.env.example` as a template):
   ```env
   PORT=8000
   MONGO_URI=mongodb://127.0.0.1:27017/payment_withdrawal?replicaSet=rs0
   ```
3. Seed test data (inserts a dummy user + wallet):
   ```bash
   npm run seed
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

---

## Routes

### Users
- `POST /api/users` - Creates a user and sets up an empty wallet

### Wallet
- `GET /api/wallet/:userId` - Get current wallet balance

### Transactions
- `GET /api/transactions/:userId` - Get all successful transaction logs

### Withdrawals
- `POST /api/withdrawals`
  - Requires `Idempotency-Key` header (to stop double clicks/replays).
  - Request body:
    ```json
    {
      "userId": "mongodb_user_id",
      "amount": 250.00,
      "destination": "Bank details"
    }
    ```

---

## Notes on Implementation

### Concurrency & Locking
To prevent race conditions and double spending, I used a combination of MongoDB transactions and Optimistic Concurrency Control (OCC). 

The withdrawal flow runs inside a MongoDB transaction using a Mongoose session. When deducting the balance, I query the wallet using both its `_id` and the expected `balance` we read earlier. If another request manages to update the balance first, the update doesn't match any document, so the transaction is aborted.

For duplicate check, I log idempotency keys in MongoDB. If a key is reused, the service returns the previous response directly.

### Database Precision
Balances are stored as `Decimal128` to avoid floating-point inaccuracies in Javascript (like `0.1 + 0.2 = 0.30000000000000004`).

### Future Improvements / TODOs
- Move slow payment gateway calls to a background worker queue (like BullMQ + Redis) instead of running them synchronously inside the database transaction.
- Add unit/integration tests.
