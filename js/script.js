// Shared character-site browser script. Implementation pending for Week 8.
// Complete the specification, test plan, and build plan before implementing.

// ===================================
// 1. VISITOR INFORMATION AND TIMER
// ===================================

// Find the visitor's input fields
const nameInput = document.getElementById("visitorName");
const ageInput = document.getElementById("visitorAge");

// Save the visitor's name
if (nameInput) {
  nameInput.addEventListener("input", function () {
    sessionStorage.setItem("visitorName", nameInput.value);
  });
}

// Save the visitor's age and start the timer
const visitorForm = document.querySelector(".visitor-fields");

if (visitorForm) {
  visitorForm.addEventListener("submit", function (event) {
    event.preventDefault();
  });
}
if (ageInput) {
  // Load previously entered age
  ageInput.value = sessionStorage.getItem("visitorAge") || "";

  ageInput.addEventListener("input", function () {
    const age = Number(ageInput.value);

    if (age > 0) {
      // Save the visitor's age
      sessionStorage.setItem("visitorAge", age);

      // Start timer only if it has not started already
      if (!sessionStorage.getItem("startTime")) {
        sessionStorage.setItem("startTime", Date.now());
      }
    }
  });
}

// ===================================
// 2. NAME AND AGE CONFIRMATION
// ===================================

// Get the visitor's saved information
const savedName = sessionStorage.getItem("visitorName");
const savedAge = sessionStorage.getItem("visitorAge");

// Find the question areas
const nameQuestion = document.getElementById("nameQuestion");
const ageQuestion = document.getElementById("ageQuestion");

// Display the visitor's name
if (nameQuestion) {
  if (savedName) {
    nameQuestion.textContent = "Your name is " + savedName + ", correct?";
  } else {
    nameQuestion.textContent =
      "You haven't entered a name yet. Please visit the About page first.";
  }
}

// Display the visitor's age
if (ageQuestion) {
  if (savedAge) {
    ageQuestion.textContent =
      "You entered " + savedAge + " years old, correct?";
  } else {
    ageQuestion.textContent =
      "You haven't entered an age yet. Please visit the About page first.";
  }
}

// ===================================
// 3. REGULAR STORY QUESTION
// ===================================

// Find the answer container
const storyChoices = document.getElementById("storyChoices");

// Create the answer choices
const storyAnswers = [
  {
    text: "Inside an abandoned workshop",
    value: "correct",
  },
  {
    text: "Inside a clocktower",
    value: "wrong",
  },
  {
    text: "In an old library",
    value: "wrong",
  },
];

// Create each answer on the page
if (storyChoices) {
  storyAnswers.forEach(function (answer, index) {
    // Create a container for the answer
    const option = document.createElement("div");
    option.className = "memory-option";

    // Create the radio button
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "storyAnswer";
    radio.id = "storyAnswer" + (index + 1);
    radio.value = answer.value;

    // Create the answer text
    const label = document.createElement("label");
    label.htmlFor = radio.id;
    label.textContent = answer.text;

    // Put everything together
    option.appendChild(radio);
    option.appendChild(label);

    // Display the answer
    storyChoices.appendChild(option);
  });
}

// ===================================
// 4. RANDOM BONUS QUESTION
// ===================================

// Find the bonus question areas
const bonusQuestion = document.getElementById("bonusQuestion");
const bonusChoices = document.getElementById("bonusChoices");

// Store the possible bonus questions
const bonusQuestions = [
  {
    question: "What happened when Oliver touched the watch?",
    answers: [
      "Its hands began spinning backward.",
      "It suddenly disappeared.",
      "It began playing music.",
    ],
    correct: "Its hands began spinning backward.",
  },

  {
    question: "What appeared in the abandoned workshop?",
    answers: [
      "A bright blue flame.",
      "A faint golden light.",
      "A mysterious shadow.",
    ],
    correct: "A faint golden light.",
  },

  {
    question: "What could Oliver's pocket watch capture?",
    answers: ["Forgotten moments.", "Precious jewels.", "Future inventions."],
    correct: "Forgotten moments.",
  },

  {
    question: "Where did Oliver travel to uncover the truth?",
    answers: [
      "Beyond his village.",
      "To a distant castle.",
      "Into a hidden forest.",
    ],
    correct: "Beyond his village.",
  },

  {
    question: "What did Oliver need to learn to protect?",
    answers: ["His pocket watch.", "The future.", "His abandoned workshop."],
    correct: "The future.",
  },
];

// Only run this section on the Interactive page
if (bonusQuestion && bonusChoices) {
  // Five-minute time limit
  const bonusTimeLimit = 5 * 60 * 1000;

  // Retrieve saved question information
  let savedIndex = sessionStorage.getItem("bonusQuestionIndex");
  let savedStart = Number(sessionStorage.getItem("bonusQuestionStart"));
  let savedAnswer = sessionStorage.getItem("bonusAnswer");

  // Retrieve previously answered bonus questions
  let completedAnswers = JSON.parse(
    sessionStorage.getItem("bonusCompletedAnswers") || "[]",
  );

  let selectedIndex;

  // Check whether a question has already been saved
  if (savedIndex === null) {
    selectedIndex = Math.floor(Math.random() * bonusQuestions.length);

    sessionStorage.setItem("bonusQuestionIndex", selectedIndex);
    sessionStorage.setItem("bonusQuestionStart", Date.now());
  } else {
    selectedIndex = Number(savedIndex);

    const timePassed = Date.now() - savedStart;

    // Rotate only after five minutes AND an answer is selected
    if (timePassed >= bonusTimeLimit && savedAnswer !== null) {
      // Save the previous question and answer
      completedAnswers.push({
        questionIndex: selectedIndex,
        answer: savedAnswer,
      });

      sessionStorage.setItem(
        "bonusCompletedAnswers",
        JSON.stringify(completedAnswers),
      );

      // Choose a different question
      let newIndex;

      do {
        newIndex = Math.floor(Math.random() * bonusQuestions.length);
      } while (newIndex === selectedIndex && bonusQuestions.length > 1);

      selectedIndex = newIndex;

      // Save the new question
      sessionStorage.setItem("bonusQuestionIndex", selectedIndex);
      sessionStorage.setItem("bonusQuestionStart", Date.now());

      // Clear the previous selection
      sessionStorage.removeItem("bonusAnswer");
      savedAnswer = null;
    }
  }

  // Get the selected question
  const selectedBonus = bonusQuestions[selectedIndex];

  // Display the question
  bonusQuestion.textContent = selectedBonus.question;

  // Generate the answer choices
  selectedBonus.answers.forEach(function (answer, index) {
    const option = document.createElement("div");
    option.className = "memory-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "bonusAnswer";
    radio.id = "bonusAnswer" + (index + 1);
    radio.value = answer;

    // Restore a previously selected answer
    if (answer === savedAnswer) {
      radio.checked = true;
    }

    // Save the visitor's selection
    radio.addEventListener("change", function () {
      sessionStorage.setItem("bonusAnswer", answer);
    });

    const label = document.createElement("label");
    label.htmlFor = radio.id;
    label.textContent = answer;

    option.appendChild(radio);
    option.appendChild(label);

    bonusChoices.appendChild(option);
  });
}

// ===================================
// 5. FINAL SCORE AND RESULTS
// ===================================

// Find the finish button and results pop-up
const finishButton = document.getElementById("finishJourney");
const resultsPopup = document.getElementById("resultsPopup");
const reverseTime = document.getElementById("reverseTime");
const leaveWorld = document.getElementById("leaveWorld");

// Find the results text areas
const resultsScore = document.getElementById("resultsScore");
const resultsTime = document.getElementById("resultsTime");
const resultsAge = document.getElementById("resultsAge");
const resultsMessage = document.getElementById("resultsMessage");

// Run when the visitor finishes the quiz
if (finishButton) {
  finishButton.addEventListener("click", function () {
    // Get the selected answers
    const nameAnswer = document.querySelector(
      'input[name="nameAnswer"]:checked',
    );

    const ageAnswer = document.querySelector('input[name="ageAnswer"]:checked');

    const storyAnswer = document.querySelector(
      'input[name="storyAnswer"]:checked',
    );

    const bonusAnswer = sessionStorage.getItem("bonusAnswer");

    // Make sure all questions have been answered
    if (!nameAnswer || !ageAnswer || !storyAnswer || !bonusAnswer) {
      alert("Please answer all four questions before finishing your journey.");
      return;
    }

    // Start the final score
    let score = 0;

    // Name confirmation: 1 point
    if (nameAnswer.value === "true") {
      score += 1;
    }

    // Age confirmation: 1 point
    if (ageAnswer.value === "true") {
      score += 1;
    }

    // Regular story question: 1 point
    if (storyAnswer.value === "correct") {
      score += 1;
    }

    // Check previously completed bonus questions
    const completedAnswers = JSON.parse(
      sessionStorage.getItem("bonusCompletedAnswers") || "[]",
    );

    // Include the current bonus answer
    const currentIndex = Number(sessionStorage.getItem("bonusQuestionIndex"));

    completedAnswers.push({
      questionIndex: currentIndex,
      answer: bonusAnswer,
    });

    // Award 2 points if at least one bonus answer is correct
    let bonusCorrect = false;

    completedAnswers.forEach(function (item) {
      const question = bonusQuestions[item.questionIndex];

      if (question && item.answer === question.correct) {
        bonusCorrect = true;
      }
    });

    if (bonusCorrect) {
      score += 2;
    }

    // Calculate the total time spent
    const startTime = Number(sessionStorage.getItem("startTime"));

    const endTime = Date.now();

    let elapsedMinutes = 0;

    if (startTime > 0) {
      elapsedMinutes = Math.floor((endTime - startTime) / 60000);
    }

    // Keep the visitor's original age
    const savedAge = Number(sessionStorage.getItem("visitorAge"));

    // Display the results
    resultsScore.textContent = "Your Final Score: " + score + " / 5 Points";

    resultsTime.textContent =
      "You spent " + elapsedMinutes + " minutes exploring Oliver's world.";

    resultsAge.textContent =
      "Your age is " +
      savedAge +
      " years, and you spent " +
      elapsedMinutes +
      " minutes exploring Oliver's world.";

    // Display Oliver's final message
    if (score === 5) {
      resultsMessage.textContent =
        "Thank you for spending every minute learning about me and paying such close attention to my story! You have uncovered my memories perfectly. It has been a pleasure having you along on this journey!";
    } else {
      resultsMessage.textContent =
        "Thank you for spending time exploring my story! There is still more to discover. Why not revisit my story, spend a few more minutes learning about my adventures, and try again? I look forward to seeing you again!";
    }

    // Show the results pop-up
    resultsPopup.hidden = false;

    // Prevent another submission
    finishButton.disabled = true;
  });
}

// Return to the About page and reset the timer
if (reverseTime) {
  reverseTime.addEventListener("click", function () {
    // Reset the timer to the current time
    sessionStorage.setItem("startTime", Date.now());

    // Return to the About page
    window.location.href = "./index.html";
  });
}

// Leave Oliver's world
if (leaveWorld) {
  leaveWorld.addEventListener("click", function () {
    window.location.href = "https://www.google.com";
  });
}

if (score === 5) {
  // Perfect score message
} else {
  // Encouragement message
}
