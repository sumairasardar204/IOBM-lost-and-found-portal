// item.js
// Shows the details of one item and the claim form

let address = new URLSearchParams(window.location.search);
let item = getItem(address.get("id"));
let user = getCurrentUser();

function showItem() {
  document.title = item.name + " | Lost and Found";
  setText("itemName", item.name);
  setText("itemNumber", item.id);
  setText("itemCategory", item.category);
  setText("itemLocation", item.location);
  setText("itemDate", niceDate(item.date));
  setText("itemDescription", item.description);
  document.getElementById("itemStatus").innerHTML = statusText(item.status);
  document.getElementById("itemPicture").innerHTML = pictureHtml(item);

  if (item.type == "lost") {
    setText("placeTitle", "Lost at");
  } else {
    setText("placeTitle", "Found at");
  }

  if (user != null) {
    setText("itemContact", item.contact);
  } else {
    document.getElementById("itemContact").innerHTML = "<a href='login.html' onclick='rememberPage()'>Log in to see the contact</a>";
  }

  if (address.get("saved") == "1") {
    setText("savedMessage", "Your report is saved. The item number is " + item.id + ".");
    show("savedMessage");
  }
}

// Find the last claim of this user for this item
function getMyClaim() {
  let claims = getList("claims");
  let myClaim = null;
  for (let i = 0; i < claims.length; i++) {
    if (claims[i].itemId == item.id && claims[i].userEmail == user.email) {
      myClaim = claims[i];
    }
  }
  return myClaim;
}

// Decide what the user can do with this item
function showClaimPart() {
  hide("claimForm");
  hide("loginButton");
  hide("claimNote");

  if (item.status == "Returned") {
    showNote("This item is already back with its owner.");
  } else if (item.type == "lost") {
    showNote("Did you find this item? Use the contact above, or <a href='report-found.html'>report it as found</a>.");
  } else if (user == null) {
    show("loginButton");
  } else if (item.reportedBy == user.email) {
    showNote("You reported this item. The admin will check any claims.");
  } else {
    let myClaim = getMyClaim();
    if (myClaim != null && myClaim.status == "Pending") {
      showNote("Your claim is sent. The admin will check it. You can see the result on your <a href='dashboard.html'>dashboard</a>.");
    } else {
      if (myClaim != null) {
        showNote("Your last claim was rejected. You can send a new one with better proof.");
      }
      show("claimForm");
      document.getElementById("claimContact").value = user.email;
    }
  }
}

function showNote(text) {
  document.getElementById("claimNote").innerHTML = text;
  show("claimNote");
}

function sendClaim(event) {
  event.preventDefault();

  let proof = getValue("proof");
  let contact = getValue("claimContact");
  let correct = true;

  setText("proofError", "");
  setText("contactError", "");

  if (proof.length < 15) {
    setText("proofError", "Write more details (15 letters or more).");
    correct = false;
  }
  if (contact.length < 5) {
    setText("contactError", "Write your email or phone number.");
    correct = false;
  }
  if (correct == false) {
    return;
  }

  let claims = getList("claims");
  let claim = {
    id: getNextId(claims, 0),
    itemId: item.id,
    userName: user.name,
    userEmail: user.email,
    proof: proof,
    contact: contact,
    date: getDate(0),
    status: "Pending"
  };
  claims.push(claim);

  if (saveList("claims", claims) == false) {
    setText("proofError", "The browser storage is full, so the claim was not saved.");
    return;
  }

  setItemStatus(item.id, "Pending Verification");
  sendClaimToGoogle(claim);

  item = getItem(item.id);
  showItem();
  showClaimPart();
}

if (item == null) {
  hide("itemPart");
  show("notFound");
} else {
  showItem();
  showClaimPart();
  document.getElementById("claimForm").addEventListener("submit", sendClaim);
  document.getElementById("loginButton").addEventListener("click", goToLogin);
}
