# ShePower Summit 2027: GTM setup guide (dataLayer events)

WordPress snippet **#10 "She Power - GTM dataLayer events"** is active on shepower.in.
It pushes the events below to `window.dataLayer`. It does **not** load GTM or GA4.

## 0. Before you start: GTM is not installed yet

Inspection on 2026-12-05 found **no GTM container, no GA4 / gtag, and no `dataLayer`** on shepower.in
(homepage, edition pages, Editions page; plugins, Code Snippets, Elementor Custom Code and
Simple Custom CSS and JS all checked). So nothing is collected until a container is installed.

Install the container **once**, using one of these:
- **A. Send Claude the container ID** (`GTM-XXXXXXX`, from tagmanager.google.com → your container).
  Claude adds the official GTM head + body code as its own small snippet.
- **B. Do it yourself:** Hostinger hPanel or a GTM plugin. Use one method only, otherwise every event is counted twice.

Create the GA4 property and its **Google tag inside GTM**. Don't also add a gtag.js snippet to the site.

## 1. Data Layer Variables (Variables → User-Defined → New → Data Layer Variable, version 2)

| GTM variable name | Data Layer Variable Name |
|---|---|
| DLV - form_type | `form_type` |
| DLV - form_name | `form_name` |
| DLV - popup_id | `popup_id` |
| DLV - registration_category | `registration_category` |
| DLV - masterclass_city | `masterclass_city` |
| DLV - focus_area | `focus_area` |
| DLV - cta_text | `cta_text` |
| DLV - cta_location | `cta_location` |
| DLV - interaction | `interaction` |
| DLV - percent_scrolled | `percent_scrolled` |
| DLV - link_url | `link_url` |
| DLV - link_domain | `link_domain` |
| DLV - link_text | `link_text` |
| DLV - error_type | `error_type` |
| DLV - page_location | `page_location` |
| DLV - page_title | `page_title` |

Every event pushes all of these keys; the ones that don't apply are `undefined`, so values never carry over from one event to the next.

## 2. Triggers (Triggers → New → Custom Event, "All Custom Events")

Simplest: **one trigger for everything**:
- Trigger name: `CE - ShePower events`
- Event name: `^(registration_cta_click|registration_popup_open|registration_type_select|registration_form_start|registration_form_submit|registration_success|registration_error|masterclass_city_select|focus_area_select|scroll_depth|whatsapp_click|outbound_link_click)$`
- Tick **Use regex matching**.

Or one Custom Event trigger per event name (event name = the exact name in section 4).

## 3. GA4 event tag

Tags → New → **Google Analytics: GA4 Event**
- Measurement ID: your GA4 `G-…` ID (or the Google tag you created)
- Event name: `{{Event}}` (built-in variable; enable it under Variables → Configure)
- Event parameters (add each one):
  `form_type`, `form_name`, `popup_id`, `registration_category`, `masterclass_city`, `focus_area`,
  `cta_text`, `cta_location`, `interaction`, `percent_scrolled`, `link_url`, `link_domain`,
  `link_text`, `error_type`. Each value is the matching `{{DLV - …}}`.
- Trigger: `CE - ShePower events`

GA4 sets `page_location` and `page_title` itself. Map the DLV versions only if you want the
cleaned URL (the snippet strips `email`, `phone`, `name`, `mobile`, `tel` and `mail` query parameters).

**In GA4 (Admin → Data streams → Enhanced measurement) turn off:**
- *Scrolls*: replaced by `scroll_depth` (25/50/75/90).
- *Outbound clicks*: replaced by `outbound_link_click`.
- *Form interactions*: replaced by the registration events. GA4's automatic form events can't tell a validation failure from a real submission.

**Custom definitions (GA4 Admin → Custom definitions → Create custom dimension, scope Event):**
`registration_category`, `form_type`, `form_name`, `popup_id`, `masterclass_city`, `focus_area`,
`cta_location`, `interaction`, `error_type`, `link_domain`. Add `percent_scrolled` as a custom metric or a dimension.

**Key event (conversion):** mark **`registration_success`** as a key event.

## 4. Events and parameters

| Event | When it fires | Parameters (besides page_location, page_title) |
|---|---|---|
| `registration_cta_click` | A button/link that opens a registration popup is clicked (header "Register Interest", track "Register for this track", Masterclass "Register Now", speaker drawer) | popup_id, form_type, cta_text, cta_location, focus_area (track buttons), registration_category + masterclass_city (Masterclass buttons) |
| `registration_popup_open` | A popup containing a form opens (once per opening) | popup_id, form_type, registration_category (the tab shown on open, or Masterclass), masterclass_city, focus_area (if opened from a track button) |
| `registration_type_select` | Visitor switches tab in popup #69 (Delegate / Partner / Media). Clicking the tab already shown doesn't fire. | popup_id, form_type, registration_category |
| `registration_form_start` | First typing or selection in a form, once per form per popup opening | form_type, form_name, popup_id, registration_category, focus_area or masterclass_city |
| `registration_form_submit` | The form **passed validation and was sent** to the server. Clicks on an incomplete form never fire it. | same as form_start |
| `registration_success` | Elementor **confirmed** the submission was saved | same as form_start |
| `registration_error` | A sent submission failed (server rejected it or the network failed) | same as form_start + error_type = `submission_failed` |
| `masterclass_city_select` | A Masterclass popup opens | popup_id, form_type, registration_category = Masterclass, masterclass_city |
| `focus_area_select` | A Focus Areas track is opened (desktop: click or hover; mobile: tap). Re-opening the same track doesn't fire again. | focus_area, interaction (`click` or `hover`) |
| `scroll_depth` | Page scrolled past 25 / 50 / 75 / 90 %, each once per page view | percent_scrolled |
| `whatsapp_click` | Click on a wa.me / whatsapp.com / whatsapp: link (none on the site yet; ready for when one is added) | link_url (without the message text), link_domain, link_text |
| `outbound_link_click` | Click on a link to another website (for example the footer social icons) | link_url (without query string), link_domain, link_text |

**Values**
- `registration_category`: `Delegate`, `Partner`, `Media`, `Masterclass`
- `form_type`: `summit_registration` (Delegate / Partner / Media) or `masterclass_registration`
- `masterclass_city`: `Trivandrum` (popup 286), `Thrissur` (popup 287), `Calicut` (popup 288)
- `popup_id`: 69 (Delegate/Partner/Media), 286, 287, 288
- `focus_area`: the track name, for example `Food & Restaurant Businesses`. Taken from the track the visitor clicked or selected in the form.

**Funnel:** `registration_cta_click` → `registration_popup_open` → (`registration_type_select`) → `registration_form_start` → `registration_form_submit` → `registration_success` / `registration_error`.
`registration_form_submit` minus `registration_success` = submissions that failed.

**Privacy:** names, emails, phone numbers, organisation names and free-text notes are never read.
The only form value read is the track dropdown (a fixed list of track names).

## 5. Sample payloads

```js
// Track button in Focus Areas
{ event: 'registration_cta_click', popup_id: 69, form_type: 'summit_registration',
  cta_text: 'Register for this track', cta_location: '3e927bd9',
  focus_area: 'Food & Restaurant Businesses',
  page_location: 'https://shepower.in/?utm_source=newsletter', page_title: 'She Power Summit – 5th Edition 2027 | Kochi | Channeliam' }

{ event: 'registration_popup_open', popup_id: 69, form_type: 'summit_registration',
  registration_category: 'Delegate', focus_area: 'Food & Restaurant Businesses', page_location: '…', page_title: '…' }

{ event: 'registration_type_select', popup_id: 69, form_type: 'summit_registration', registration_category: 'Partner', … }

{ event: 'registration_form_start', form_type: 'summit_registration', form_name: 'She Power 2027 - Delegate Registration',
  popup_id: 69, registration_category: 'Delegate', focus_area: 'Food & Restaurant Businesses', … }

{ event: 'registration_form_submit', /* same parameters as form_start */ }
{ event: 'registration_success',     /* same parameters as form_start */ }
{ event: 'registration_error', /* same parameters */ error_type: 'submission_failed' }

// Masterclass
{ event: 'registration_cta_click', popup_id: 287, form_type: 'masterclass_registration',
  registration_category: 'Masterclass', masterclass_city: 'Thrissur', cta_text: 'Register Now', cta_location: '4e527456', … }
{ event: 'masterclass_city_select', popup_id: 287, form_type: 'masterclass_registration',
  registration_category: 'Masterclass', masterclass_city: 'Thrissur', … }
{ event: 'registration_success', form_type: 'masterclass_registration', form_name: 'She Power Masterclass - Kochi',
  popup_id: 287, registration_category: 'Masterclass', masterclass_city: 'Thrissur', … }

// Engagement
{ event: 'focus_area_select', focus_area: 'Women Startups', interaction: 'click', … }
{ event: 'scroll_depth', percent_scrolled: 50, … }
{ event: 'outbound_link_click', link_url: 'https://www.linkedin.com/showcase/she-power', link_domain: 'www.linkedin.com', … }
{ event: 'whatsapp_click', link_url: 'https://wa.me/91XXXXXXXXXX', link_domain: 'wa.me', link_text: '…' }
```

## 6. Testing in GTM Preview
1. GTM → **Preview** → enter `https://shepower.in/`.
2. In the Tag Assistant panel, each event appears in the left column. Click one → **Data Layer** tab to see its parameters, **Tags** tab to confirm the GA4 event tag fired once.
3. Check in GA4 → Admin → **DebugView**.
4. Test the form events without saving real data: submit a Masterclass form with `[TEST]` in the name, then delete the entry in Elementor → Submissions.

Quick check without GTM (browser console on shepower.in):
```js
dataLayer.filter(e => e.event)
```

## 7. Notes
- Popup #287's form is still named "She Power Masterclass - Kochi" until the registration deploy. `masterclass_city` already reports **Thrissur**, so reports are correct. `form_name` changes after the deploy.
- The Media tab exists only in draft popup #935 until the registration deploy; its events were tested there.
- Payment tracking is out of scope until fees are finalised.
