const MAX_MARKS_PER_SUBJECT = 100;

const studentNameInput = document.getElementById("student-name");
const markInputs = Array.from(document.querySelectorAll(".subject-mark"));
const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const errorMessage = document.getElementById("error-message");
const resultCard = document.getElementById("result-card");

const outName = document.getElementById("out-name");
const outTotal = document.getElementById("out-total");
const outPercentage = document.getElementById("out-percentage");
const outGrade = document.getElementById("out-grade");
const progressFill = document.getElementById("progress-fill");

/**
 * Calculates total marks and percentage from an array of numeric marks.
 */
function calculateTotalAndPercentage(marks) {
  const total = marks.reduce((sum, score) => sum + score, 0);
  const maxTotal = marks.length * MAX_MARKS_PER_SUBJECT;
  const percentage = (total / maxTotal) * 100;
  return { total, maxTotal, percentage };
}

/**
 * Assigns a letter grade based on percentage using conditional statements.
 */
function assignGrade(percentage) {
  if (percentage >= 90) {
    return "A+ (Outstanding)";
  } else if (percentage >= 80) {
    return "A (Excellent)";
  } else if (percentage >= 70) {
    return "B (Very Good)";
  } else if (percentage >= 60) {
    return "C (Good)";
  } else if (percentage >= 50) {
    return "D (Average)";
  } else if (percentage >= 40) {
    return "E (Pass)";
  } else {
    return "F (Needs Improvement)";
  }
}

function clearValidationStates() {
  studentNameInput.classList.remove("invalid");
  markInputs.forEach((input) => input.classList.remove("invalid"));
  errorMessage.textContent = "";
}

function handleCalculate() {
  clearValidationStates();

  const studentName = studentNameInput.value.trim();
  if (!studentName) {
    studentNameInput.classList.add("invalid");
    errorMessage.textContent = "Please enter the student's name.";
    resultCard.classList.add("hidden");
    studentNameInput.focus();
    return;
  }

  const parsedMarks = [];
  let hasInvalidMark = false;

  markInputs.forEach((input) => {
    const rawValue = input.value.trim();
    const numericValue = Number(rawValue);

    if (
      rawValue === "" ||
      !Number.isFinite(numericValue) ||
      numericValue < 0 ||
      numericValue > MAX_MARKS_PER_SUBJECT
    ) {
      input.classList.add("invalid");
      hasInvalidMark = true;
    } else {
      parsedMarks.push(numericValue);
    }
  });

  if (hasInvalidMark) {
    errorMessage.textContent = "Please enter valid marks between 0 and 100 for all five subjects.";
    resultCard.classList.add("hidden");
    return;
  }

  const { total, maxTotal, percentage } = calculateTotalAndPercentage(parsedMarks);
  const grade = assignGrade(percentage);

  outName.textContent = studentName;
  outTotal.textContent = `${Number(total.toFixed(2))} / ${maxTotal}`;
  outPercentage.textContent = `${percentage.toFixed(2)}%`;
  outGrade.textContent = grade;
  progressFill.style.width = `${percentage.toFixed(2)}%`;

  resultCard.classList.remove("hidden");
}

function handleReset() {
  document.getElementById("marks-form").reset();
  clearValidationStates();
  resultCard.classList.add("hidden");
  progressFill.style.width = "0%";
}

calculateBtn.addEventListener("click", handleCalculate);
resetBtn.addEventListener("click", handleReset);
