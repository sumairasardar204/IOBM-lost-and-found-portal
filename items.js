// items.js
// Shows all items with search and filters

addOptions("category", categories);
addOptions("location", locations);
addOptions("status", statuses);

// Check if the item has all the words that the user typed
function hasWords(item, search) {
  let text = item.name + " " + item.description + " " + item.category + " " + item.location;
  text = text.toLowerCase();

  let words = search.toLowerCase().split(" ");
  for (let i = 0; i < words.length; i++) {
    if (text.includes(words[i]) == false) {
      return false;
    }
  }
  return true;
}

function showItems() {
  let search = getValue("search");
  let category = getValue("category");
  let place = getValue("location");
  let status = getValue("status");
  let date = getValue("date");

  let items = getList("items");
  sortByDate(items);

  let html = "";
  let count = 0;

  for (let i = 0; i < items.length; i++) {
    let item = items[i];
    let match = true;

    if (hasWords(item, search) == false) {
      match = false;
    }
    if (category != "" && item.category != category) {
      match = false;
    }
    if (place != "" && item.location != place) {
      match = false;
    }
    if (status != "" && item.status != status) {
      match = false;
    }
    if (date != "" && item.date < date) {
      match = false;
    }

    if (match) {
      html += itemBox(item);
      count++;
    }
  }

  setText("count", "Items: " + count);
  document.getElementById("list").innerHTML = html;

  if (count == 0) {
    show("empty");
  } else {
    hide("empty");
  }
}

function clearFilters() {
  document.getElementById("search").value = "";
  document.getElementById("category").value = "";
  document.getElementById("location").value = "";
  document.getElementById("status").value = "";
  document.getElementById("date").value = "";
  showItems();
}

document.getElementById("search").addEventListener("input", showItems);
document.getElementById("category").addEventListener("change", showItems);
document.getElementById("location").addEventListener("change", showItems);
document.getElementById("status").addEventListener("change", showItems);
document.getElementById("date").addEventListener("change", showItems);
document.getElementById("clearButton").addEventListener("click", clearFilters);

// The search box on the home page sends its text in the page address
let address = new URLSearchParams(window.location.search);
if (address.get("search") != null) {
  document.getElementById("search").value = address.get("search");
}

showItems();
