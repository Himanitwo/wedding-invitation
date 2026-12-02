# Wedding Invitation — GitHub Pages + Google Sheets RSVP

This folder contains the original wedding invitation page with only the email-based RSVP delivery changed to Google Sheets submission. The invitation design, text, events, venue, video, music, countdown, and scratch card have otherwise been left unchanged.

## 1. Create the Google Sheet

1. Create a Google Sheet named `Wedding RSVP Responses`.
2. Keep the first sheet tab named `Sheet1` (or change the script to match your tab name).
3. Add these headings in row 1:

   `Timestamp | Guest Name | Attending | Number of Guests`

## 2. Set up Google Apps Script

1. In the Sheet, open **Extensions → Apps Script**.
2. Replace the editor contents with the code in `GoogleAppsScript.gs`.
3. Save the project.
4. Choose **Deploy → New deployment**.
5. Select the gear icon → **Web app**.
6. Set **Execute as: Me** and **Who has access: Anyone**.
7. Click **Deploy**, authorize it, and copy the Web App URL ending in `/exec`.

## 3. Add the Web App URL to the website

Open `index.html` and find:

`const RSVP_SCRIPT_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";`

Replace the placeholder text with your deployed Apps Script URL, keeping the URL inside the quotation marks.

Example format:

`const RSVP_SCRIPT_URL = "https://script.google.com/macros/s/...../exec";`

Do not share your Google password or make the spreadsheet public. The Apps Script web app receives form submissions and writes them to the sheet under your Google account.

## 4. Publish on GitHub Pages

1. Create a **public** GitHub repository (for example, `wedding-invitation`).
2. Upload `index.html`, `.nojekyll`, and `GoogleAppsScript.gs` (the `.gs` file is for your reference; it does not need to be uploaded for the site to work).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then Save.
6. Your site URL will be `https://YOUR-USERNAME.github.io/wedding-invitation/`.

## Important testing note

The browser sends the RSVP to Apps Script using a `no-cors` request, so the page cannot read Google's response. The thank-you message means the browser sent the request; verify that a test row actually appears in the Google Sheet before sharing the invitation widely. If you edit or redeploy the Apps Script, check that the deployed web app URL is still the one in `index.html`.
