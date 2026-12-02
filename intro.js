let terms = [2, 5, 8];
let sum = 15;

function showTerms() {
    document.getElementById("terms").textContent = terms.join(", ");
    document.getElementById("sum").textContent = terms.join(" + ") + " = " + sum;
    document.getElementById("reset").disabled = terms.length === 3;
    document.getElementById("add").disabled = terms.length === 6;
}

function addTerm() {
    if (terms.length >= 6) return;
    const next = terms[terms.length - 1] + 3;
    terms.push(next);
    sum += next;
    showTerms();
}

function resetTerms() {
    terms = [2, 5, 8];
    sum = 15;
    showTerms();
}
