// storage.js
// Functions to save and read data.
// The data is saved in the browser with localStorage.

// Read a list. If nothing is saved yet, give an empty list.
function getList(listName) {
  let text = localStorage.getItem("lostfound_" + listName);
  if (text == null) {
    return [];
  }
  return JSON.parse(text);
}

// Save a list. It gives false if the browser storage is full.
function saveList(listName, list) {
  try {
    localStorage.setItem("lostfound_" + listName, JSON.stringify(list));
    return true;
  } catch (error) {
    return false;
  }
}

// Give a date like 2026-05-14. For today use getDate(0), for yesterday use getDate(1).
function getDate(daysAgo) {
  let d = new Date();
  d.setDate(d.getDate() - daysAgo);

  let year = d.getFullYear();
  let month = d.getMonth() + 1;
  let day = d.getDate();

  if (month < 10) {
    month = "0" + month;
  }
  if (day < 10) {
    day = "0" + day;
  }
  return year + "-" + month + "-" + day;
}

// Add example data so the website is not empty
function addSampleData() {
  let student = "student@university.edu";
  let office = "office@university.edu";

  let users = [
    { name: "Demo Student", email: "student@university.edu", password: "student123", role: "student" },
    { name: "Demo Admin", email: "admin@university.edu", password: "admin123", role: "admin" }
  ];

  let items = [
    { id: 1001, type: "found", name: "Black mobile phone", category: "Mobile Phone", description: "Black phone with a clear cover. Found on a table near the counter.", date: getDate(1), location: "Cafeteria", contact: office, image: "", status: "Found", reportedBy: office },
    { id: 1002, type: "lost", name: "Student ID card", category: "ID Card", description: "University ID card in a blue lanyard.", date: getDate(2), location: "Library", contact: student, image: "", status: "Lost", reportedBy: student },
    { id: 1003, type: "found", name: "Brown leather wallet", category: "Wallet", description: "Small brown wallet with some cards inside.", date: getDate(3), location: "Parking", contact: office, image: "", status: "Found", reportedBy: office },
    { id: 1004, type: "found", name: "Calculus textbook", category: "Books", description: "Calculus book with notes written on the first page.", date: getDate(4), location: "Classroom", contact: student, image: "", status: "Found", reportedBy: student },
    { id: 1005, type: "lost", name: "Set of three keys", category: "Keys", description: "Three keys on a metal ring with a red tag.", date: getDate(5), location: "Sports Ground", contact: office, image: "", status: "Lost", reportedBy: office },
    { id: 1006, type: "found", name: "Grey backpack", category: "Bag", description: "Grey backpack with two pockets. Found under a desk.", date: getDate(6), location: "Computer Lab", contact: office, image: "", status: "Returned", reportedBy: office },
    { id: 1007, type: "lost", name: "White earphones", category: "Electronics", description: "White wireless earphones in a round case.", date: getDate(7), location: "Library", contact: office, image: "", status: "Lost", reportedBy: office },
    { id: 1008, type: "lost", name: "Black umbrella", category: "Other", description: "Long black umbrella with a wooden handle.", date: getDate(8), location: "Admin Office", contact: office, image: "", status: "Lost", reportedBy: office }
  ];

  saveList("users", users);
  saveList("items", items);
  saveList("claims", []);
  localStorage.setItem("lostfound_ready", "yes");
}

// Add the example data only on the first visit
if (localStorage.getItem("lostfound_ready") == null) {
  addSampleData();
}

// Find one item by its number
function getItem(id) {
  let items = getList("items");
  for (let i = 0; i < items.length; i++) {
    if (items[i].id == id) {
      return items[i];
    }
  }
  return null;
}

// Change the status of one item
function setItemStatus(id, newStatus) {
  let items = getList("items");
  for (let i = 0; i < items.length; i++) {
    if (items[i].id == id) {
      items[i].status = newStatus;
    }
  }
  saveList("items", items);
}

// Give the next number: biggest number + 1
function getNextId(list, startNumber) {
  let biggest = startNumber;
  for (let i = 0; i < list.length; i++) {
    if (list[i].id > biggest) {
      biggest = list[i].id;
    }
  }
  return biggest + 1;
}

// Give the user who is logged in. If nobody is logged in, give null.
function getCurrentUser() {
  let email = localStorage.getItem("lostfound_session");
  let users = getList("users");
  for (let i = 0; i < users.length; i++) {
    if (users[i].email == email) {
      return users[i];
    }
  }
  return null;
}

// Send data to a Google Form
function sendToGoogle(formId, data) {
  let address = "https://docs.google.com/forms/d/e/" + formId + "/formResponse";
  fetch(address, { method: "POST", mode: "no-cors", keepalive: true, body: data });
}

function sendReportToGoogle(item) {
  if (reportFormId == "") {
    return;
  }
  let data = new URLSearchParams();
  data.append(reportEntry.id, item.id);
  data.append(reportEntry.type, item.type);
  data.append(reportEntry.name, item.name);
  data.append(reportEntry.category, item.category);
  data.append(reportEntry.description, item.description);
  data.append(reportEntry.date, item.date);
  data.append(reportEntry.location, item.location);
  data.append(reportEntry.contact, item.contact);
  sendToGoogle(reportFormId, data);
}

function sendClaimToGoogle(claim) {
  if (claimFormId == "") {
    return;
  }
  let data = new URLSearchParams();
  data.append(claimEntry.itemId, claim.itemId);
  data.append(claimEntry.userName, claim.userName);
  data.append(claimEntry.proof, claim.proof);
  data.append(claimEntry.contact, claim.contact);
  sendToGoogle(claimFormId, data);
}
