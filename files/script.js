// Shows an error if a field is empty, then returns its value
function checkField(id) {
  let value = document.getElementById(id).value;
  let error = document.getElementById(id + "Error");

  if (value == "") {
    error.textContent = "This field is required.";
  } else {
    error.textContent = "";
  }
  return value;
}

// Puts a value in the student record
function showValue(field, value) {
  document.querySelector('[data-field="' + field + '"]').textContent = value;
}

// Runs when the form is submitted
document.getElementById("enrollmentForm").onsubmit = function (event) {
  event.preventDefault(); // stops the page from reloading

  let studentId = checkField("studentId");
  let fullName = checkField("fullName");
  let course = checkField("course");
  let yearLevel = checkField("yearLevel");
  let subjectName = checkField("subjectName");
  let status = checkField("enrollmentStatus");

  // Stop if any field is empty
  if (studentId == "" || fullName == "" || course == "" ||
      yearLevel == "" || subjectName == "" || status == "") {
    return;
  }

  // Show student and enrollment information together
  showValue("studentId", studentId);
  showValue("fullName", fullName);
  showValue("course", course);
  showValue("yearLevel", yearLevel);
  showValue("subjectName", subjectName);
  showValue("enrollmentStatus", status);

  // Gives the status its color: "enrolled" or "pending"
  document.getElementById("statusBadge").className = status.toLowerCase();

  document.getElementById("emptyMessage").hidden = true;
  document.getElementById("recordDetails").hidden = false;
};