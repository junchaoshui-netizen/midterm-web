function checkAnswer(form, correctAnswer) {
    const question = form.parentElement;
    const message = form.querySelector('[role="status"]');
    const input = form.elements.answer.value.trim().replace("−", "-");
    const answerWithCommas = correctAnswer.toLocaleString("en-US");

    question.querySelector(".help").hidden = false;
    if (Number(input) === correctAnswer || input === answerWithCommas) {
        message.textContent = "Correct!";
        message.className = "correct";
        form.querySelector("fieldset").disabled = true;
        form.querySelector("button").hidden = true;
        question.querySelector('button[type="button"]').hidden = false;
    } else {
        message.textContent = "Try again. You can use the hint below.";
        message.className = "wrong";
    }
}

function nextQuestion(currentId, nextId) {
    document.getElementById(currentId).hidden = true;
    const next = document.getElementById(nextId);
    next.hidden = false;
    next.querySelector("h2").focus();
}
