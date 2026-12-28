# Interest lists and HerdMind

The Available Calves and Available Lambs forms send submissions through the website's server to HerdMind. HerdMind stores them in its existing MongoDB database, scoped to the configured farm account. No separate PostgreSQL database, email inbox, or spreadsheet is required.

## Prepare HerdMind

The corresponding changes are in `/Users/cowmountaincattleco/HerdMind/CoatNCalf`:

- `backend/routers/website_interests.py`: authenticated ingestion, private listing, new-inquiry count, and status updates.
- `backend/server.py`: registers the router.
- `frontend/app/website-interests.tsx`: cattle/sheep and status filters, contact links, follow-up controls.
- `frontend/app/(tabs)/ranch-office.tsx`: new-inquiry banner, refreshed when focused, when returning to the foreground, and every minute while Ranch Office is active.
- `frontend/src/lib/officeHubs.ts` and `frontend/src/lib/api.ts`: inbox navigation and API methods.
- `backend/tests/test_website_interests.py`: authentication, validation, ownership and retry tests.

Set these **server environment variables** on the HerdMind backend:

| Variable | Value |
| --- | --- |
| `CMCC_INTEREST_OWNER_EMAIL` | The exact login email of the HerdMind account that should receive inquiries, in lowercase. This is not necessarily the farm's public email. |
| `CMCC_INTEREST_TOKEN` | A new random integration secret, at least 32 characters. |

Generate a secret locally with `openssl rand -hex 32` and paste the same value into the two services' environment settings. Do not commit it or paste it into chat. The secret permits inquiry creation only; it cannot read inquiries or choose a different farm.

Deploy the HerdMind backend. Its existing MongoDB connection is reused, and the inquiry indexes are created at startup. Deploy/build the frontend changes through the app's usual release process; existing installed app builds will not acquire a new screen unless they receive the updated frontend.

## Connect the website

Set these **server environment variables** on the website hosting service:

| Variable | Value |
| --- | --- |
| `HERDMIND_INTEREST_URL` | `https://YOUR-HERDMIND-BACKEND/api/integrations/cmcc/interests` |
| `HERDMIND_INTEREST_TOKEN` | The same value as `CMCC_INTEREST_TOKEN`. |

HerdMind's checked-in default backend URL is `https://coatncalf.onrender.com`; confirm it is the backend used by your installed app before using it here. Never prefix these variables with `NEXT_PUBLIC_`.

For Render, this website needs a **Web Service**, because form submission uses a server route. Build with `npm ci && npm run build` and start with `npm run start`. Keep the backend and website environment settings separate. See [Render's Next.js deployment guide](https://render.com/docs/deploy-nextjs-app).

Before the live connection is configured, submissions return a clear failure message and keep the visitor's entered details. They are never reported as saved. A successful response requires HerdMind to acknowledge the exact submission ID after database storage. Retries reuse that ID and do not reset a previously handled inquiry to New.

## Verify after deployment

1. Submit one test cattle inquiry and one test sheep inquiry through the website.
2. Sign into the configured farm's HerdMind account and open **Ranch Office → Website Interest List**.
3. Confirm all fields, livestock filters and dates; then mark one inquiry Contacted and confirm the New count decreases.
4. Sign into a different account and confirm these inquiries are absent.
5. Retry a submission with the same ID and confirm it creates no duplicate and preserves its follow-up status.

## Alerts and limits

The current alert is an **in-app banner in Ranch Office**, not a phone push notification or SMS. Opening/focusing Ranch Office refreshes its count. Push notifications, background notifications and text-message delivery are not configured or promised by this implementation.

The inbox shows up to the newest 1,000 matches and indicates when that limit is reached. Use filters to narrow the list. All visitors' original inquiry details are preserved; status updates do not modify them. The integration allows up to 300 ingestion attempts per hour per configured farm. It also rejects unsupported livestock/sex combinations, excessive field lengths and missing authentication. The website has a honeypot and rejects cross-origin form requests; these measures are not a replacement for CAPTCHA if spam becomes a problem.

## Local checks

Website:

```sh
npm run lint
node --test tests/interest-list.test.mjs
npx next build --webpack
```

HerdMind (from `CoatNCalf/backend`, with backend requirements installed):

```sh
python -m unittest discover -s tests -p test_website_interests.py
```

HerdMind frontend:

```sh
npx tsc --noEmit --incremental false
```


## Expanded interest popup

The collection pages open a native modal dialog. Name, livestock choice and at least one contact method (phone or email) are required; all traits and timing are optional. Visitors choose Cows, Sheep, or Both using radio controls, with nothing selected initially. Cows is sent to HerdMind as Cattle. Only preferences for selected livestock are shown, along with relevant starting prices before submission. Multiple cattle/sheep preferences are validated on the website server and included as labeled lines in the inquiry notes, which remain visible in the HerdMind inbox and carry into buyer-contact notes. These details are not automatic matching filters. Phone is presented first and preferred. Selecting calls or texts requires a phone number; selecting email requires an email address. Deploy the backend contact-validation update first so phone-only inquiries are accepted.

Deploy HerdMind's Both-species support before deploying the website popup. Existing inquiries remain supported. Cattle and Sheep inbox filters each include Both inquiries, and converting a Both inquiry creates a buyer contact with species set to any rather than cattle only.
