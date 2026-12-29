// report.js
// Used by report-lost.html and report-found.html
// The variable reportType is written in the HTML page. It is "lost" or "found".

let user = getCurrentUser();
let imageText = "";     // the picture is saved as text

if (user == null) {
  goToLogin();
} else {
  document.getElementById("contact").value = user.email;
}

addOptions("category", categories);
addOptions("location", locations);
document.getElementById("date").max = getDate(0);

// When the user chooses a picture, read it and show it on the page
function readPicture() {
  let file = document.getElementById("image").files[0];
  imageText = "";
  hide("preview");
  setText("imageError", "");

  if (file == undefined) {
    return;
  }

  let picture = new Image();
  picture.onload = function () {
    imageText = makeSmall(picture);
    document.getElementById("preview").src = imageText;
    show("preview");
  };
  picture.onerror = function () {
    setText("imageError", "This file is not a picture. Choose a JPG or PNG file.");
    document.getElementById("image").value = "";
  };
  picture.src = URL.createObjectURL(file);
}

// Make the picture smaller, because the browser can save only about 5 MB
function makeSmall(picture) {
  let width = picture.width;
  let height = picture.height;

  if (width > 600) {
    height = height * 600 / width;
    width = 600;
  }
  if (height > 600) {
    width = width * 600 / height;
    height = 600;
  }

  let canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  let pen = canvas.getContext("2d");
  pen.fillStyle = "white";
  pen.fillRect(0, 0, width, height);
  pen.drawImage(picture, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.7);
}

// Check all fields. It gives true if everything is correct.
function checkForm() {
  let correct = true;

  setText("nameError", "");
  setText("categoryError", "");
  setText("locationError", "");
  setText("dateError", "");
  setText("descriptionError", "");
  setText("imageError", "");
  setText("contactError", "");
  setText("formError", "");

  if (getValue("name").length < 3) {
    setText("nameError", "Write the item name (3 letters or more).");
    correct = false;
  }
  if (getValue("category") == "") {
    setText("categoryError", "Choose a category.");
    correct = false;
  }
  if (getValue("location") == "") {
    setText("locationError", "Choose a location.");
    correct = false;
  }
  if (getValue("date") == "" || getValue("date") > getDate(0)) {
    setText("dateError", "Choose today or a day before today.");
    correct = false;
  }
  if (getValue("description").length < 10) {
    setText("descriptionError", "Write a little more (10 letters or more).");
    correct = false;
  }
  if (reportType == "found" && imageText == "") {
    setText("imageError", "Add a picture so the owner can recognise the item.");
    correct = false;
  }
  if (getValue("contact").length < 5) {
    setText("contactError", "Write your email or phone number.");
    correct = false;
  }
  if (correct == false) {
    setText("formError", "Please correct the fields with red text.");
  }
  return correct;
}

function saveReport(event) {
  event.preventDefault();     // stop the page from reloading

  if (checkForm() == false) {
    return;
  }

  let status = "Found";
  if (reportType == "lost") {
    status = "Lost";
  }

  let items = getList("items");
  let item = {
    id: getNextId(items, 1000),
    type: reportType,
    name: getValue("name"),
    category: getValue("category"),
    description: getValue("description"),
    date: getValue("date"),
    location: getValue("location"),
    contact: getValue("contact"),
    image: imageText,
    status: status,
    reportedBy: user.email
  };
  items.push(item);

  if (saveList("items", items) == false) {
    setText("formError", "The browser storage is full. Use a smaller picture or delete old reports.");
    return;
  }

  sendReportToGoogle(item);
  window.location.href = "item.html?id=" + item.id + "&saved=1";
}

document.getElementById("image").addEventListener("change", readPicture);
document.getElementById("reportForm").addEventListener("submit", saveReport);
