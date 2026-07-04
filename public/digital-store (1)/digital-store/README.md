# The Plate & Page — Digital Store (Photography & E-Books)

A complete, self-contained e-commerce site for selling digital photographs and
e-books, with a manual EasyPaisa payment workflow. No payment gateway, no
monthly SaaS fees — everything runs on a free SQLite database and local file
storage.

---

## 1. Tech stack (and why)

| Layer          | Choice                              | Why |
|----------------|--------------------------------------|-----|
| Framework      | **Next.js 14** (App Router)          | One project = frontend + backend (API routes), free to host, huge community |
| Styling        | **Tailwind CSS**                     | Fast, consistent, small CSS output |
| Database       | **SQLite** via **Prisma ORM**        | Zero-config, free, a single file (`dev.db`) — no database server to pay for or manage |
| Auth (admin)   | Signed **JWT cookie** + password in `.env` | Simple, no third-party auth service needed |
| File storage   | Local disk (`/public/uploads` for covers/previews, `/private-uploads` for full files) | Free; full files are served only through a guarded API route, never linked directly |

Everything above is free and open-source. The only recurring cost, if any, is
wherever you eventually host it (see **Deployment** below — free options exist).

---

## 2. Project structure

```
digital-store/
├─ prisma/
│  └─ schema.prisma        # Database schema (Product, Order, Settings)
├─ lib/
│  ├─ prisma.js            # Prisma client singleton
│  ├─ auth.js              # Admin session cookie helpers
│  └─ files.js             # Save uploaded files to disk
├─ middleware.js           # Protects /admin pages and /api/admin/* routes
├─ app/
│  ├─ layout.js            # Root layout, fonts, navbar
│  ├─ globals.css
│  ├─ page.js              # Home / catalog page
│  ├─ product/[id]/page.js # Product detail page (preview + Buy button)
│  ├─ download/[token]/page.js   # Buyer's order status + download page
│  ├─ admin/
│  │  ├─ login/page.js     # Admin login
│  │  ├─ page.js           # Admin dashboard (orders, catalog, settings)
│  │  └─ upload/page.js    # Upload new book/picture form
│  └─ api/
│     ├─ orders/route.js               # POST: buyer submits Txn ID
│     ├─ download/[token]/route.js     # GET: streams file if order approved
│     └─ admin/
│        ├─ login/route.js
│        ├─ logout/route.js
│        ├─ upload/route.js            # POST: create product (multipart)
│        ├─ settings/route.js          # POST: update EasyPaisa number
│        └─ orders/[id]/route.js       # PATCH: approve/reject an order
├─ components/            # ProductCard, BuyPanel (modal), Navbar, admin widgets
├─ .env.example           # Copy to .env and fill in
└─ package.json
```

---

## 3. Database schema

```prisma
model Product {
  id          String   @id @default(uuid())
  type        String   // "book" | "picture"
  title       String
  description String
  priceRs     Int
  coverImage  String   // public thumbnail
  previewFile String?  // public sample/watermarked file
  fullFile    String   // PRIVATE full-quality file (filename only)
  createdAt   DateTime @default(now())
  orders      Order[]
}

model Order {
  id            String   @id @default(uuid())
  productId     String
  buyerName     String
  buyerContact  String
  txnId         String   // EasyPaisa transaction ID
  status        String   @default("pending") // pending | approved | rejected
  downloadToken String   @unique @default(uuid())
  createdAt     DateTime @default(now())
  approvedAt    DateTime?
}

model Settings {
  id                   Int    @id @default(1)
  easypaisaNumber      String
  easypaisaAccountName String
}
```

**Why `fullFile` is stored outside `/public`:** anything in `/public` is
directly reachable by URL. The real book/photo file lives in
`/private-uploads`, which is never exposed. The only way to get it is through
`/api/download/[token]`, which checks `Order.status === "approved"` first.

---

## 4. The EasyPaisa workflow, step by step

1. Visitor opens a product page, clicks **"Buy via EasyPaisa."**
2. A modal shows your EasyPaisa number and the price, and asks for their name,
   contact, and the Txn ID after they pay.
3. Submitting creates an `Order` with `status: "pending"` and a unique
   `downloadToken`. The buyer is sent to `/download/[token]`, which they
   should bookmark.
4. You open `/admin`, see the order under **Pending approval**, open your
   EasyPaisa app, confirm the Txn ID and amount match, then click **Approve**
   (or **Reject** if it doesn't check out).
5. The buyer's `/download/[token]` page automatically shows a working
   **Download** button once approved — no email or extra step needed.

---

## 5. Running it locally

You'll need [Node.js](https://nodejs.org) (v18+) installed — that's free.

```bash
cd digital-store
npm install                 # installs Next.js, Prisma, Tailwind, etc. (free, open-source)
cp .env.example .env        # then edit .env — see below
npx prisma db push          # creates dev.db with the schema above
npm run db:seed             # creates a default Settings row
npm run dev                 # starts the site at http://localhost:3000
```

### Fill in `.env`

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="any-long-random-string"
ADMIN_PASSWORD="choose-a-strong-password"
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
```

Then:
1. Visit `http://localhost:3000/admin/login` and sign in with `ADMIN_PASSWORD`.
2. Go to the dashboard → **EasyPaisa settings** → enter your real EasyPaisa
   number and account name.
3. Click **+ Upload new item** to add your first book or photo.

---

## 6. Deploying for free

Because this uses local file storage + SQLite, avoid platforms that don't
give you a persistent filesystem (e.g. plain Vercel serverless will reset
your uploaded files and database on every deploy). Good free-tier options
that DO keep files and the database persistent:

- **Render.com** — free web service tier + a persistent disk add-on
- **Railway.app** — free starter credit, persistent volumes
- A **low-cost VPS** later (Hetzner, DigitalOcean) once you're earning —
  run `npm run build && npm start` behind a process manager like `pm2`

Whichever you choose, remember to set the same environment variables
(`DATABASE_URL`, `JWT_SECRET`, `ADMIN_PASSWORD`, `NEXT_PUBLIC_BASE_URL`) on
the host, and mount `dev.db`, `private-uploads/`, and `public/uploads/` on
persistent storage so they survive restarts.

---

## 7. Security notes

- Change `ADMIN_PASSWORD` and `JWT_SECRET` before going live — never keep the
  example values.
- The admin cookie is `httpOnly`, so it can't be read by JavaScript/XSS.
- Full files are never linked publicly — only through the token-gated
  download route.
- Since approval is manual, double-check the Txn ID and amount in your
  EasyPaisa app before clicking **Approve** — this is your fraud check.

---

## 8. Ideas for later (optional, still free)

- Add a "reject reason" note field so buyers know what went wrong.
- Add pagination once your catalog grows past ~30 items.
- Add simple email notifications (e.g. free tier of Resend or Brevo) when an
  order is approved, instead of asking buyers to bookmark their link.
