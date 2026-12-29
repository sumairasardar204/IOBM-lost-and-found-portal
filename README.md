# University Lost and Found Portal

A website where students and staff can report, search and claim lost and found items on campus.
ICT Lab semester project (BS SE).

**Group:** Sumaira Shah (lead, 20261-41895), Muhammad Shafay (20261-40730), M. Saad Tariq (20261-40867)

## Features

- Register and log in as student or staff
- Report a lost item or a found item, with a picture
- Search and filter by name, category, location, status and date
- Send a claim with proof of ownership
- Dashboard with your own reports and claims
- Admin panel: approve or reject claims, change status, delete reports, download for Excel

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | student@university.edu | student123 |
| Admin | admin@university.edu | admin123 |

## How to run

Open `index.html` in Google Chrome. Nothing needs to be installed.

## Files

| File | Work |
|---|---|
| `index.html` | Home page |
| `items.html`, `item.html` | All items, and one item with the claim form |
| `report-lost.html`, `report-found.html` | Report forms |
| `login.html`, `register.html` | Accounts |
| `dashboard.html`, `admin.html` | User dashboard and admin panel |
| `css/style.css` | All design |
| `js/storage.js` | Saves and reads data (localStorage) |
| `js/common.js` | Menu, item boxes and helper functions |
| `js/config.js` | Categories, locations and Google Forms settings |
| other `js` files | Code of the pages |

## Where the data is saved

Data is saved in the browser with **localStorage**. Each browser has its own data, so a report made
on one computer does not show on another computer. The login is a demo and is not secure. A real
version needs a server and a database.

## Connect Google Forms and Google Sheets (optional)

This sends a copy of every report and claim to your Google Sheet.

1. Make a Google Form with 8 **Short answer** questions: Item number, Type, Name, Category,
   Description, Date, Location, Contact. Do not mark them as required.
2. In the form settings, turn off "Limit to 1 response" and do not collect email addresses, so
   people can send it without a Google sign-in.
3. Open the **Responses** tab and click **Link to Sheets**.
4. Click the three dots, then **Get pre-filled link**. Write a different word in each box and copy the link.
5. The link looks like `https://docs.google.com/forms/d/e/FORM_ID/viewform?usp=pp_url&entry.123=...`
   Copy `FORM_ID` into `reportFormId` and every `entry.` number into `reportEntry` in `js/config.js`.
6. Make a second form for claims with 4 questions: Item number, User name, Proof, Contact.
   Write its values in `claimFormId` and `claimEntry`.
7. Send one test report and check that a new row shows in the Google Sheet.

Pictures are not sent to Google Forms.
