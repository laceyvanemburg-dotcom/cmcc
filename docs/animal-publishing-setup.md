# Manually publish HerdMind animals to the CMCC website

Every website update requires **Review before publishing → Publish this version to website**. Normal animal saves, photos, status changes, and sales in HerdMind never publish automatically.

The website continues to use its existing animal collection until the live feed is configured. Published profiles then replace matching existing website URLs, and new profiles join their selected collection. Existing animals not yet linked remain visible with the current website copy.

## Hosting configuration

Deploy the HerdMind backend changes before enabling the website connection.

On the **HerdMind backend**, set:

| Variable | Value |
| --- | --- |
| `CMCC_WEBSITE_OWNER_EMAIL` | The exact HerdMind login email of the CMCC farm account, lowercase. Only this account gets publishing access. |
| `CMCC_WEBSITE_TOKEN` | A new random secret, at least 32 characters, used only for the website's read-only connection. |

Generate the secret with `openssl rand -hex 32`. Store it in the services' private environment settings. Do not commit it, place it in a public frontend variable, reuse the interest-list token, or paste it into chat.

On the **website service**, set:

| Variable | Value |
| --- | --- |
| `HERDMIND_ANIMALS_URL` | `https://YOUR-HERDMIND-BACKEND/api/integrations/cmcc/animals` |
| `HERDMIND_WEBSITE_TOKEN` | The same value as `CMCC_WEBSITE_TOKEN`. |

The checked-in HerdMind default backend is `https://coatncalf.onrender.com`; confirm this is the backend used by your installed app. Redeploy/rebuild the website after setting these variables so Next.js renders the animal pages with the live feed. The website must run as a Next.js server, not a static export.

Deploy/build the HerdMind frontend changes through the app's normal release process. Existing installed builds will not have the new screen unless they receive that frontend update.

No new database is needed: drafts, published snapshots, and approved photos use HerdMind's existing MongoDB. The unique published-URL index is created at startup.

## Your publishing workflow

1. Open an animal in HerdMind and choose **Website profile · review & publish**. This action is visible only to the configured CMCC account.
2. For an existing website animal, use its matching website profile. Current approved website text is included in `backend/data/cmcc_website_profiles.json` so the initial move does not replace your carefully written descriptions with internal notes.
3. Edit the public fields. **Load latest public details from animal record** imports name, sex, birth date, color, available parent names, breed percentage, generation and Sold status where recorded. Review these before publishing. Public genetic testing descriptions and other editorial text remain under your control.
4. Choose whether to publish the current animal photo. Otherwise, keep the existing website photo. New photos must be JPEG, PNG or WebP and no larger than 5 MB.
5. **Save draft only** keeps changes private. **Review before publishing** saves the draft and shows exactly the public text and selected current-animal photo for that version. Existing website photo paths remain identified by their paths in the review.
6. On first publication replacing an existing profile, explicitly confirm the link. Select **Publish this version to website** to publish it.
7. Open or reload the website profile after publishing. With the live connection configured, animal pages fetch the latest publication for each request. Animal-card links do not preload an older detail page. A tab already open still needs to be reloaded to show a newly published version.

All fields on this editor are intended to be public. Internal animal notes, genetic notes, lab case identifiers, financial records, buyer names and contact details are never automatically copied into the public profile. Only type visitor-facing copy into the public description fields.

## Sold animals and stable links

- Updating HerdMind to Sold leaves the website unchanged until you publish a draft marked Sold.
- If the private animal record is already Sold, publishing an Available profile is rejected.
- A published Sold profile remains in its collection and gets a clear Sold banner on the detail page and card. Visitors can use the Sold collection filter; the All filter includes it.
- The individual profile and pedigree remain accessible. The animal-specific purchase inquiry button is removed.
- The profile URL is locked after first publication. Changing a public name does not change its URL.
- Deleting or editing a private HerdMind animal does not remove the last published profile. There is no automatic unpublishing.
- Another animal cannot overwrite an already linked profile URL. Conflicting draft edits from another session are rejected and must be reloaded.

## Failure behavior

A missing connection leaves the original website collection in place. With a live connection configured, animal pages require HerdMind to be reachable on each request. A partially configured connection or failed live feed shows a retry/contact message instead of silently restoring old availability or a cached public profile. Photo assets remain cacheable because each published photo has its own content hash.

Photos are captured when a draft is saved. Subsequent private photo edits do not change the published image. Photo URLs contain a content hash so new publications can use new images without changing old cached photo content.

The website accepts only the explicit public-profile schema. The read-only connection cannot read private animals, drafts, buyer information or unrelated farm accounts. Data limits are 2,000 published profiles, 100 offspring names per profile and 5 MB per uploaded photo.

## Deployment verification

1. Open an existing animal, save a changed draft, and confirm the website is unchanged.
2. Review and publish it; confirm the public page updates, retains its URL and contains only the public fields.
3. Add a test animal and publish it into the correct collection. Confirm its URL works without another website deployment.
4. Mark it Sold in HerdMind. Confirm the website still shows the previous version until the Sold draft is published.
5. Publish the Sold draft. Confirm its card and detail page show Sold, its pedigree remains, and its purchase inquiry button is absent.
6. Change a private note, buyer field or photo without publishing. Confirm no public changes occur.
7. Sign in to a different HerdMind account. Confirm publishing is unavailable.

## Local checks

Website:

```sh
npm run lint
node --test tests/*.test.mjs
npx next build --webpack
```

HerdMind, with backend requirements installed:

```sh
cd backend
python -m unittest discover -s tests -p test_website_publishing.py
```

HerdMind frontend:

```sh
npx tsc --noEmit --incremental false
```
