// config.js
// Settings of the website

// These lists are used in the forms and filters
let categories = ["ID Card", "Mobile Phone", "Wallet", "Books", "Keys", "Bag", "Electronics", "Other"];
let locations = ["Library", "Cafeteria", "Computer Lab", "Classroom", "Parking", "Sports Ground", "Admin Office", "Other"];
let statuses = ["Lost", "Found", "Pending Verification", "Returned"];

// Google Forms (optional)
// Write your form ID here to also save reports in Google Sheets.
// If the form ID is empty, nothing is sent. See README.md for the steps.
let reportFormId = "";
let reportEntry = {
  id: "entry.0000000001",
  type: "entry.0000000002",
  name: "entry.0000000003",
  category: "entry.0000000004",
  description: "entry.0000000005",
  date: "entry.0000000006",
  location: "entry.0000000007",
  contact: "entry.0000000008"
};

let claimFormId = "";
let claimEntry = {
  itemId: "entry.0000000001",
  userName: "entry.0000000002",
  proof: "entry.0000000003",
  contact: "entry.0000000004"
};
