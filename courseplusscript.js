var form = document.getElementById("courseForm");
var checks = document.getElementsByClassName("sub");
var totalText = document.getElementById("totalCr");
var errorText = document.getElementById("errorMsg");
var resultBox = document.getElementById("resultBox");

function updateCredits() {
  var total = 0;
  for (var i = 0; i < checks.length; i++) {
    if (checks[i].checked) {
      total = total + Number(checks[i].getAttribute("data-cr"));
    }
  }
  totalText.textContent = total;
  return total;
}

for (var i = 0; i < checks.length; i++) {
  checks[i].addEventListener("change", updateCredits);
}

form.addEventListener("submit", function(e) {
  e.preventDefault();
  var name = document.getElementById("studentName").value;
  var roll = document.getElementById("rollNo").value;
  var slot = document.querySelector('input[name="slot"]:checked');
  var credits = updateCredits();

  if (name === "" || roll === "") {
    errorText.textContent = "Please enter your name and roll number.";
    return;
  }
  if (credits < 12) {
    errorText.textContent = "Please select at least 12 credits.";
    return;
  }
  if (!slot) {
    errorText.textContent = "Please select a class schedule.";
    return;
  }

  errorText.textContent = "";
  var list = [];
  for (var i = 0; i < checks.length; i++) {
    if (checks[i].checked) {
      list.push(checks[i].value);
    }
  }

  resultBox.classList.remove("hidden");
  resultBox.innerHTML = "<strong>Registration Confirmed!</strong><br>" +
    "Student: " + name + " (" + roll + ")<br>" +
    "Schedule: " + slot.value + "<br>" +
    "Courses: " + list.join(", ") + "<br>" +
    "Total Credits: " + credits;
});