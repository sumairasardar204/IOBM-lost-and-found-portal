// common.js
// Functions that are used on many pages

// Show or hide a part of the page
function show(id) {
  document.getElementById(id).style.display = "";
}

function hide(id) {
  document.getElementById(id).style.display = "none";
}

// Get the text that the user typed in a field
function getValue(id) {
  return document.getElementById(id).value.trim();
}

// Write text in a part of the page
function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// Change special signs, so text from users cannot work as HTML code
function cleanText(text) {
  text = String(text);
  text = text.replaceAll("&", "&amp;");
  text = text.replaceAll("<", "&lt;");
  text = text.replaceAll(">", "&gt;");
  text = text.replaceAll('"', "&quot;");
  return text;
}

// Change 2026-05-14 to 14 May 2026
function niceDate(date) {
  let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let parts = date.split("-");
  let year = parts[0];
  let month = months[Number(parts[1]) - 1];
  let day = Number(parts[2]);
  return day + " " + month + " " + year;
}

// Add options to a drop-down list
function addOptions(selectId, list) {
  let select = document.getElementById(selectId);
  for (let i = 0; i < list.length; i++) {
    select.innerHTML += "<option>" + list[i] + "</option>";
  }
}

// Give the status with the right color. The colors are in style.css.
function statusText(status) {
  let className = "returned";
  if (status == "Lost") {
    className = "lost";
  } else if (status == "Found") {
    className = "found";
  } else if (status == "Pending Verification" || status == "Pending") {
    className = "pending";
  } else if (status == "Approved") {
    className = "approved";
  } else if (status == "Rejected") {
    className = "rejected";
  }
  return "<span class='" + className + "'>" + status + "</span>";
}

// Give the picture of an item, or a grey box if there is no picture
function pictureHtml(item) {
  if (item.image == "") {
    return "<div class='no-picture'>No picture</div>";
  }
  return '<img src="' + cleanText(item.image) + '" alt="Picture of the item">';
}

// Make the box of one item
function itemBox(item) {
  let place = "Found at: ";
  if (item.type == "lost") {
    place = "Lost at: ";
  }

  let html = "<div class='item-box'>";
  html += pictureHtml(item);
  html += "<h3>" + cleanText(item.name) + "</h3>";
  html += "<p>" + place + cleanText(item.location) + "</p>";
  html += "<p>Date: " + niceDate(item.date) + "</p>";
  html += "<p>Status: " + statusText(item.status) + "</p>";
  html += "<a href='item.html?id=" + item.id + "'>View details</a>";
  html += "</div>";
  return html;
}

// Put the newest items first
function sortByDate(items) {
  items.sort(function (a, b) {
    if (a.date < b.date) {
      return 1;
    }
    if (a.date > b.date) {
      return -1;
    }
    return b.id - a.id;
  });
}

// Remember this page, so the user can come back after login
function rememberPage() {
  sessionStorage.setItem("pageAfterLogin", window.location.href);
}

// Send the user to the login page
function goToLogin() {
  rememberPage();
  window.location.replace("login.html");
}

// The Log Out link opens the home page after this
function logout() {
  localStorage.removeItem("lostfound_session");
}

// Show the right links in the menu
function showMenu() {
  let user = getCurrentUser();
  if (user != null) {
    hide("menuLogin");
    show("menuDashboard");
    show("menuLogout");
    if (user.role == "admin") {
      show("menuAdmin");
    }
  }
}

showMenu();
