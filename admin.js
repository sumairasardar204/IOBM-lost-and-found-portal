// admin.js
// The admin can check claims, change the status, delete reports
// and download all reports for Excel

let user = getCurrentUser();

function showMessage(text) {
  setText("message", text);
  show("message");
}

// Show the claims that are waiting
function showClaims() {
  let claims = getList("claims");
  let html = "";

  for (let i = 0; i < claims.length; i++) {
    let claim = claims[i];
    if (claim.status == "Pending") {
      let item = getItem(claim.itemId);
      html += "<div class='claim-box'>";
      html += "<h3><a href='item.html?id=" + item.id + "'>" + cleanText(item.name) + "</a> (item " + item.id + ")</h3>";
      html += "<p><b>What the finder wrote:</b> " + cleanText(item.description) + "</p>";
      html += "<p><b>Proof from " + cleanText(claim.userName) + ":</b> " + cleanText(claim.proof) + "</p>";
      html += "<p><b>Contact:</b> " + cleanText(claim.contact) + "</p>";
      html += "<button class='button' onclick='approveClaim(" + claim.id + ")'>Approve and mark returned</button>";
      html += "<button class='button delete-button' onclick='rejectClaim(" + claim.id + ")'>Reject</button>";
      html += "</div>";
    }
  }

  if (html == "") {
    html = "<p>No claims to check. New claims will show here.</p>";
  }
  document.getElementById("claims").innerHTML = html;
}

// Make the drop-down list for the status of one item
function statusSelect(item) {
  let html = "<select aria-label='Status' onchange='changeStatus(" + item.id + ", this.value)'>";
  for (let i = 0; i < statuses.length; i++) {
    if (statuses[i] == item.status) {
      html += "<option selected>" + statuses[i] + "</option>";
    } else {
      html += "<option>" + statuses[i] + "</option>";
    }
  }
  html += "</select>";
  return html;
}

// Show all reports in the table
function showReports() {
  let items = getList("items");
  let html = "";

  for (let i = items.length - 1; i >= 0; i--) {
    let item = items[i];
    let type = "Found";
    if (item.type == "lost") {
      type = "Lost";
    }

    html += "<tr>";
    html += "<td>" + item.id + "</td>";
    html += "<td><a href='item.html?id=" + item.id + "'>" + cleanText(item.name) + "</a></td>";
    html += "<td>" + type + "</td>";
    html += "<td>" + cleanText(item.location) + "</td>";
    html += "<td>" + niceDate(item.date) + "</td>";
    html += "<td>" + statusSelect(item) + "</td>";
    html += "<td><button class='button delete-button' onclick='deleteReport(" + item.id + ")'>Delete</button></td>";
    html += "</tr>";
  }
  document.getElementById("reports").innerHTML = html;
}

// Find one claim in the list by its number
function findClaim(claims, id) {
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].id == id) {
      return claims[i];
    }
  }
  return null;
}

function approveClaim(id) {
  let claims = getList("claims");
  let claim = findClaim(claims, id);
  claim.status = "Approved";

  // An item has only one owner, so reject the other waiting claims
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].itemId == claim.itemId && claims[i].status == "Pending") {
      claims[i].status = "Rejected";
    }
  }

  saveList("claims", claims);
  setItemStatus(claim.itemId, "Returned");
  showMessage("Claim approved. The item is marked as returned.");
  showClaims();
  showReports();
}

function rejectClaim(id) {
  let claims = getList("claims");
  let claim = findClaim(claims, id);
  claim.status = "Rejected";
  saveList("claims", claims);

  // Check if another person is also waiting for this item
  let otherClaim = false;
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].itemId == claim.itemId && claims[i].status == "Pending") {
      otherClaim = true;
    }
  }

  // If nobody is waiting, the item goes back to Found
  let item = getItem(claim.itemId);
  if (otherClaim == false && item.status == "Pending Verification") {
    setItemStatus(item.id, "Found");
  }

  showMessage("Claim rejected.");
  showClaims();
  showReports();
}

function changeStatus(id, newStatus) {
  setItemStatus(id, newStatus);
  showMessage("Status changed to " + newStatus + ".");
}

function deleteReport(id) {
  if (confirm("Delete this report? You cannot get it back.") == false) {
    return;
  }

  // Make new lists without the deleted item and its claims
  let items = getList("items");
  let newItems = [];
  for (let i = 0; i < items.length; i++) {
    if (items[i].id != id) {
      newItems.push(items[i]);
    }
  }

  let claims = getList("claims");
  let newClaims = [];
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].itemId != id) {
      newClaims.push(claims[i]);
    }
  }

  saveList("items", newItems);
  saveList("claims", newClaims);
  showMessage("Report deleted.");
  showClaims();
  showReports();
}

// Prepare one value for the Excel file
function csvValue(value) {
  let text = String(value);
  let first = text.charAt(0);

  // Excel reads these signs as a formula, so put ' before them
  if (first == "=" || first == "+" || first == "-" || first == "@") {
    text = "'" + text;
  }
  text = text.replaceAll('"', '""');
  return '"' + text + '"';
}

// Make a CSV file. Microsoft Excel can open it.
function downloadReports() {
  let items = getList("items");
  let text = "Item number,Type,Name,Category,Description,Date,Location,Contact,Status\r\n";

  for (let i = 0; i < items.length; i++) {
    let item = items[i];
    text += csvValue(item.id) + ",";
    text += csvValue(item.type) + ",";
    text += csvValue(item.name) + ",";
    text += csvValue(item.category) + ",";
    text += csvValue(item.description) + ",";
    text += csvValue(item.date) + ",";
    text += csvValue(item.location) + ",";
    text += csvValue(item.contact) + ",";
    text += csvValue(item.status) + "\r\n";
  }

  // "\ufeff" tells Excel to read all languages correctly
  let file = new Blob(["\ufeff" + text], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "lost-and-found-report.csv";
  link.click();
}

function resetData() {
  if (confirm("Delete all reports, claims and accounts, and put the sample data back?")) {
    addSampleData();
    showMessage("Sample data is back.");
    showClaims();
    showReports();
  }
}

if (user == null) {
  goToLogin();
} else if (user.role != "admin") {
  window.location.replace("dashboard.html");
} else {
  showClaims();
  showReports();
  document.getElementById("downloadButton").addEventListener("click", downloadReports);
  document.getElementById("resetButton").addEventListener("click", resetData);
}
