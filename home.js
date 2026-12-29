// home.js
// Shows the newest items on the home page

let items = getList("items");
sortByDate(items);

let foundHtml = "";
let lostHtml = "";
let foundCount = 0;
let lostCount = 0;

for (let i = 0; i < items.length; i++) {
  if (items[i].status != "Returned") {
    if (items[i].type == "found" && foundCount < 2) {
      foundHtml += itemBox(items[i]);
      foundCount++;
    }
    if (items[i].type == "lost" && lostCount < 4) {
      lostHtml += itemBox(items[i]);
      lostCount++;
    }
  }
}

if (foundCount == 0) {
  foundHtml = "<p>No found items right now.</p>";
}
if (lostCount == 0) {
  lostHtml = "<p>No lost items right now.</p>";
}

document.getElementById("foundItems").innerHTML = foundHtml;
document.getElementById("lostItems").innerHTML = lostHtml;
