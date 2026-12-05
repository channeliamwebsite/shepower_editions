# ShePower registrations → Google Sheets: Apps Script setup

Spreadsheet: https://docs.google.com/spreadsheets/d/1x6-dmhvHYgp8EbopHpwCWQivYckp7bY16YW6_QW1ABM/edit
Script file: `apps-script/Code.gs` (this folder)

Do these steps while signed in to the Google account that owns the spreadsheet. About 5 minutes.

## 1. Add the script to the spreadsheet
1. Open the spreadsheet.
2. Menu **Extensions → Apps Script**. A new tab opens with a file called `Code.gs`.
3. Delete everything in `Code.gs`, paste the full contents of `apps-script/Code.gs`, and press **Save** (disk icon).
4. Optional: rename the project (top left, "Untitled project") to `ShePower Registrations`.

## 2. Add the shared secret
1. In WordPress, go to **Settings → ShePower Sheets** and click **Show** next to *Shared secret*. Copy the value.
   (This page appears once snippet #9 is active.)
2. In Apps Script, click the **gear icon (Project Settings)** in the left sidebar.
3. Scroll to **Script properties → Add script property**.
   - Property: `SHARED_SECRET`
   - Value: the secret you copied
4. Click **Save script properties**.

Do not paste the secret into chat, email or the script code.

## 3. Authorize and create the headers
1. Go back to the **Editor** (`< >` icon in the left sidebar).
2. In the toolbar function menu, choose **initializeHeaders**, then click **Run**.
3. Google asks for permission:
   - **Review permissions** → pick your account.
   - If you see "Google hasn't verified this app": **Advanced → Go to ShePower Registrations (unsafe)**. This is your own script.
   - **Allow**. The script only asks to edit this spreadsheet and to connect to external services (to reply to WordPress).
4. The execution log should end with lines like `{"Delegate":"added: Submission ID, …", …}`.
5. Check the spreadsheet: all four tabs (Delegate, Media, Masterclass, Partner) now have bold, frozen headers in row 1. Existing data is untouched.

## 4. Deploy as a web app
1. Click **Deploy → New deployment**.
2. Click the gear next to *Select type* → **Web app**.
3. Settings:
   - Description: `ShePower registrations v1`
   - **Execute as: Me**
   - **Who has access: Anyone**
     (Needed so the WordPress server can reach it without a Google login. Every request is still rejected unless it carries a valid signature made with the shared secret.)
4. Click **Deploy** and authorize again if asked.
5. Copy the **Web app URL** (it ends in `/exec`).

## 5. Connect WordPress
1. In WordPress, go to **Settings → ShePower Sheets**.
2. Paste the Web app URL into **Apps Script web app URL** and click **Save**.
3. Click **Test connection**. It should say **OK**.

Or send the Web app URL to Claude and it will save it and run the test. The URL is not secret on its own.

## Updating the script later
Edit `Code.gs`, save, then **Deploy → Manage deployments → (pencil) Edit → Version: New version → Deploy**.
The web app URL stays the same.
