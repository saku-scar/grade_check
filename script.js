const courseRules = {
  COMP101: {
    passMark: 50,
    aMark: 85,
    bMark: 75
  },
  MATH102: {
    passMark: 50,
    aMark: 80,
    bMark: 70
  },
  ENGL100: {
    passMark: 50,
    aMark: 90,
    bMark: 80
  }
};
function showRequirement() {
  const course = document.getElementById("course").value;
  const requirement = document.getElementById("requirement");
  const rule = courseRules[course];

  requirement.textContent =
    course +
    " requirements: Pass " +
    rule.passMark +
    "+, A " +
    rule.aMark +
    "+, B " +
    rule.bMark +
    "+";
}

function checkGrade() {
  const course = document.getElementById("course").value;
  const scoreInput = document.getElementById("score");
  const score = Number(scoreInput.value);
  const result = document.getElementById("result");

  const rule = courseRules[course];

  if (scoreInput.value === "") {
    result.textContent = "Please enter your score.";
    result.style.color = "#b45309";
    return;
  }

  if (score < 0 || score > 100) {
    result.textContent = "Please enter a score between 0 and 100.";
    result.style.color = "#b45309";
    return;
  }

  if (score < rule.passMark) {
  result.textContent =
    "Fail - You scored " +
    score +
    " in " +
    course +
    ". You need at least " +
    rule.passMark +
    " to pass.";
  result.style.color = "#b91c1c";
} else if (score >= rule.aMark) {
  result.textContent =
    "Pass - Your grade is A. You scored " + score + " in " + course + ".";
  result.style.color = "#0b6b3a";
} else if (score >= rule.bMark) {
  result.textContent =
    "Pass - Your grade is B. You scored " + score + " in " + course + ".";
  result.style.color = "#0b6b3a";
} else {
  result.textContent =
    "Pass - Your grade is C. You scored " + score + " in " + course + ".";
  result.style.color = "#0b6b3a";
}
}
showRequirement();

