"use strict";

// select all element by id
const form = document.getElementById("gradeForm");
const studentNameInput = document.getElementById("studentName");
const nimInput = document.getElementById("nim");
const InputTask1  = document.getElementById("task1");
const InputTask2  = document.getElementById("task2");
const InputTask3  = document.getElementById("task3");
const report = document.getElementById("report");
const feedback = document.getElementById("feedback");
const historyContainer = document.getElementById("history");

// muat riwayat dari localStorage
let calculationHistory = [];
try {
    calculationHistory = JSON.parse(localStorage.getItem("calculationHistory")) || [];
} catch (error) {
    calculationHistory = [];
}

// menghitung rata rata nilai tugassssss
function calculateAverage(score1, score2, score3) {
    return (score1 + score2 + score3) /3;
}

// perhitungan Nilai
function determineGrade(average) {
    const rounded = Math.round(average);

    if (rounded >= 96) return "A";
    if (rounded >= 90) return "A-";
    if (rounded >= 86) return "B+";
    if (rounded >= 80) return "B";
    if (rounded >= 76) return "B-";
    if (rounded >= 70) return "C+";
    if (rounded >= 65) return "C";
    if (rounded >= 60) return "C-";
    if (rounded >= 55) return "D+";
    if (rounded >= 50) return "D";
    return "F";
}

// perhitungan grade point
function determineGradePoint(average){
    const rounded = Math.round(average);

    if (rounded >= 96) return 4.00;
    if (rounded >= 90) return 3.67;
    if (rounded >= 86) return 3.33;
    if (rounded >= 80) return 3.00;
    if (rounded >= 76) return 2.67;
    if (rounded >= 70) return 2.33;
    if (rounded >= 65) return 2.00;
    if (rounded >= 60) return 1.67;
    if (rounded >= 55) return 1.33;
    if (rounded >= 50) return 1.00;
    return 0.00;
}

// validasi input user
function isValidScore(rawValue) {
    if (rawValue.trim() === "")  {
        return false;
    }

    const score = Number(rawValue);
    return Number.isFinite(score) &&
        score >=0 &&
        score <= 100;
}

function displayHistory() {
    historyContainer.innerHTML = "";

    if (calculationHistory.length === 0) {
        const empty = document.createElement("li");
        empty.textContent = "No calculation history yet.";
        historyContainer.appendChild(empty);
        return;
    }

    calculationHistory.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent =
            item.name + " (" + item.nim + ") - Average: " + item.average +
            ", Grade: " + item.grade + ", Point: " + item.point;
        historyContainer.appendChild(li);
    });
}

// handler calculate buttton (submit)
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentName = studentNameInput.value.trim();
    const nim = nimInput.value.trim();
    const raw1 = InputTask1.value;
    const raw2 = InputTask2.value;
    const raw3 = InputTask3.value;

    if (
        studentName === "" ||
        nim === "" ||
        !isValidScore(raw1) ||
        !isValidScore(raw2) ||
        !isValidScore(raw3)
    ) {
        feedback.textContent = "Please enter valid information";
        feedback.classList.remove("success");
        feedback.classList.add("error");
        feedback.classList.remove("hidden");
        return;
    }

    const score1 = Number(raw1);
    const score2 = Number(raw2);
    const score3 = Number(raw3);
    const average = calculateAverage(score1, score2, score3);
    const grade = determineGrade(average);
    const gradePoint = determineGradePoint(average);

    document.getElementById("resultName").textContent = "Name: " + studentName;
    document.getElementById("resultNIM").textContent = "NIM: " + nim;
    document.getElementById("resultAverage").textContent = "Average: " + average.toFixed(2);
    document.getElementById("resultGrade").textContent = "Grade: " + grade;
    document.getElementById("resultPoint").textContent = "Grade Point: " + gradePoint.toFixed(2);

     // simpan ke riwayat
    calculationHistory.push({
        name: studentName,
        nim: nim,
        average: average.toFixed(2),
        grade: grade,
        point: gradePoint.toFixed(2)
    });
    localStorage.setItem("calculationHistory", JSON.stringify(calculationHistory));
    displayHistory();

    report.classList.remove("hidden");
    feedback.textContent = "Calculation completed";
    feedback.classList.remove("error");
    feedback.classList.add("success");
    feedback.classList.remove("hidden");
});

// handler reset buttton
form.addEventListener("reset", function () {
    report.classList.add("hidden");
    feedback.textContent = "";
    feedback.classList.add("hidden");
});

// tampilkan riwayat saat halaman dibuka
displayHistory();

//








