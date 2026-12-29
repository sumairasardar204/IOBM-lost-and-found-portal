// dashboard.js
// Shows the reports and claims of the logged in user

let user = getCurrentUser();

function showMyReports() {
  let items = getList("items");
  let html = "";

  // Start from the end, so the newest report comes first
  for (let i = items.length - 1; i >= 0; i--) {
    if (items[i].reportedBy == user.email) {
      html += itemBox(items[i]);
    }
  }

  if (html == "") {
    html = "<p>You have no reports yet. Use the buttons above to report an item.</p>";
  }
  document.getElementById("myReports").innerHTML = html;
}

function showMyClaims() {
  let claims = getList("claims");
  let html = "";

  for (let i = claims.length - 1; i >= 0; i--) {
    let claim = claims[i];
    if (claim.userEmail == user.email) {
      let item = getItem(claim.itemId);
      html += "<tr>";
      html += "<td><a href='item.html?id=" + item.id + "'>" + cleanText(item.name) + "</a></td>";
      html += "<td>" + cleanText(claim.proof) + "</td>";
      html += "<td>" + niceDate(claim.date) + "</td>";
      html += "<td>" + statusText(claim.status) + "</td>";
      html += "</tr>";
    }
  }

  if (html == "") {
    hide("claimsTable");
    show("noClaims");
  } else {
    document.getElementById("myClaims").innerHTML = html;
  }
}

if (user == null) {
  goToLogin();
} else {
  setText("hello", "Hello, " + user.name);
  showMyReports();
  showMyClaims();
}
