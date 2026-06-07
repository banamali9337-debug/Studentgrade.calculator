function calculateGrade() {

    let sub1 = Number(document.getElementById("sub1").value);
    let sub2 = Number(document.getElementById("sub2").value);
    let sub3 = Number(document.getElementById("sub3").value);
    let sub4 = Number(document.getElementById("sub4").value);
    let sub5 = Number(document.getElementById("sub5").value);

    // Validation
    if (
        sub1 > 100 || sub2 > 100 ||
        sub3 > 100 || sub4 > 100 ||
        sub5 > 100
    ) {
        alert("Marks cannot be greater than 100");
        return;
    }

    let total = sub1 + sub2 + sub3 + sub4 + sub5;

    let percentage = total / 5;

    let grade;

    if (percentage >= 90) {
        grade = "A";
    }
    else if (percentage >= 80) {
        grade = "B";
    }
    else if (percentage >= 70) {
        grade = "C";
    }
    else if (percentage >= 60) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    let status;

    if (percentage >= 30) {
        status = "Pass";
    }
    else {
        status = "Fail";
    }

    document.getElementById("result").innerHTML =
        `
        <h3>Total Marks: ${total}</h3>
        <h3>Percentage: ${percentage.toFixed(2)}%</h3>
        <h3>Grade: ${grade}</h3>
        <h3>Status: ${status}</h3>
        `;
}