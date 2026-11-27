
// =====================================
// 1. Student Class
// =====================================

class Student {

    // Private Fields (الحقول الخاصة)

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخلي اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Grade 1 Setter and Getter

    set grade1(value) {

        if (value === "") {
            throw new Error("من فضلك أدخلي درجة المادة الأولى");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }

        this.#grade1 = grade;
    }

    get grade1() {
        return this.#grade1;
    }

    // Grade 2 Setter and Getter

    set grade2(value) {

        if (value === "") {
            throw new Error("من فضلك أدخلي درجة المادة الثانية");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }

        this.#grade2 = grade;
    }

    get grade2() {
        return this.#grade2;
    }

    // Grade 3 Setter and Getter

    set grade3(value) {

        if (value === "") {
            throw new Error("من فضلك أدخلي درجة المادة الثالثة");
        }

        let grade = Number(value);

        if (!Number.isFinite(grade) || grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }

        this.#grade3 = grade;
    }

    get grade3() {
        return this.#grade3;
    }

    // Attendance Setter and Getter

    set attendance(value) {

        if (value === "") {
            throw new Error("من فضلك أدخلي نسبة الحضور");
        }

        let attendanceValue = Number(value);

        if (!Number.isFinite(attendanceValue) ||
            attendanceValue < 0 ||
            attendanceValue > 100) {

            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = attendanceValue;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average

    get average() {

        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;

    }

}


// =====================================
// 2. Students Array
// =====================================

let studentsList = [];


// =====================================
// 3. Get HTML Elements
// =====================================

const studentName = document.getElementById("studentName");

const grade1 = document.getElementById("grade1");

const grade2 = document.getElementById("grade2");

const grade3 = document.getElementById("grade3");

const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");

const mercyBtn = document.getElementById("mercyBtn");

const studentsContainer = document.getElementById("studentsList");

const errorBox = document.getElementById("errorBox");

const reportBox = document.getElementById("reportBox");


// =====================================
// 4. Safe HTML Text
// =====================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return symbols[character];

    });

}


// =====================================
// 5. Display Students
// =====================================

function displayStudents() {

    if (studentsList.length === 0) {

        studentsContainer.innerHTML = `
            <p class="empty-message">
                لم تتم إضافة أي طالب حتى الآن.
            </p>
        `;

        return;
    }

    studentsContainer.innerHTML = studentsList.map(function(student, index) {

        return `

            <div class="student-card">

                <h5>${index + 1} - ${escapeHTML(student.name)}</h5>

                <p>المادة الأولى: ${student.grade1}</p>

                <p>المادة الثانية: ${student.grade2}</p>

                <p>المادة الثالثة: ${student.grade3}</p>

                <p>نسبة الحضور: ${student.attendance}%</p>

                <p>
                    <strong>
                        متوسط الدرجات: ${student.average.toFixed(2)}
                    </strong>
                </p>

            </div>

        `;

    }).join("");

}


// =====================================
// 6. Add Student Button
// =====================================

addStudentBtn.addEventListener("click", function() {

    try {

        // Hide Old Error

        errorBox.style.display = "none";

        // Create New Student Object

        let student = new Student(

            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value

        );

        // Add Student to Array

        studentsList.push(student);

        // Display Students

        displayStudents();

        // Clear Inputs

        studentName.value = "";

        grade1.value = "";

        grade2.value = "";

        grade3.value = "";

        attendance.value = "";

        // Clear Previous Report

        reportBox.innerHTML = "";

    }

    catch(error) {

        errorBox.textContent = error.message;

        errorBox.style.display = "block";

    }

});


// =====================================
// 7. Mercy Committee Button
// =====================================

mercyBtn.addEventListener("click", function() {

    // Filter: Select Students Between 40 and 49

    const strugglingStudents = studentsList.filter(function(student) {

        return student.average >= 40 && student.average <= 49;

    });


    // Check if There Are No Students

    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `

            <div class="alert alert-info">

                لا يوجد طلاب متعثرون يستحقون الرأفة حالياً.

            </div>

        `;

        return;

    }


    // Map: Add 5 Marks to Each Student Average

    const studentsAfterMercy = strugglingStudents.map(function(student) {

        return {

            name: student.name,

            oldAverage: student.average,

            newAverage: student.average + 5

        };

    });


    // Reduce: Calculate Total New Averages

    const totalAverage = studentsAfterMercy.reduce(function(total, student) {

        return total + student.newAverage;

    }, 0);


    // Calculate General Average

    const generalAverage = totalAverage / studentsAfterMercy.length;


    // Display Final Report

    reportBox.innerHTML = `

        <div class="report-card">

            <h4>التقرير النهائي للجنة الرأفة</h4>

            <hr>

            <p>

                <strong>عدد الطلاب المتعثرين:</strong>

                ${studentsAfterMercy.length}

            </p>

            <h5>أسماء الطلاب ونتائجهم:</h5>

            <ul>

                ${studentsAfterMercy.map(function(student) {

                    return `

                        <li>

                            <strong>${escapeHTML(student.name)}</strong>

                            <br>

                            المتوسط قبل الرأفة:

                            ${student.oldAverage.toFixed(2)}

                            <br>

                            المتوسط بعد الرأفة:

                            ${student.newAverage.toFixed(2)}

                        </li>

                    `;

                }).join("")}

            </ul>

            <hr>

            <h5>

                المتوسط العام بعد الرأفة:

                ${generalAverage.toFixed(2)}

            </h5>

        </div>

    `;

});

