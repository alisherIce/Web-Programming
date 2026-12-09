const fs = require('fs/promises');
const path = require('path');

// Optional command-line argument: node grades.js students.json
const inputName = process.argv[2] || 'students.json';
const inputPath = path.resolve(__dirname, inputName);
const outputPath = path.join(__dirname, 'grades.json');

function getLetterGrade(average) {
    if (average >= 90) return 'A';
    if (average >= 80) return 'B';
    if (average >= 70) return 'C';
    if (average >= 60) return 'D';
    return 'F';
}

async function calculateGrades() {
    try {
        // Read JSON asynchronously so the process is not blocked while waiting.
        const fileContent = await fs.readFile(inputPath, 'utf8');
        const students = JSON.parse(fileContent);

        if (!Array.isArray(students)) {
            throw new Error('The input JSON must contain an array of students.');
        }

        const results = students.map((student) => {
            if (!student.name || !Array.isArray(student.scores) || student.scores.length === 0) {
                throw new Error('Each student needs a name and at least one score.');
            }

            const validScores = student.scores.every(
                (score) => Number.isFinite(score) && score >= 0 && score <= 100
            );

            if (!validScores) {
                throw new Error(`Scores for ${student.name} must be numbers from 0 to 100.`);
            }

            const total = student.scores.reduce((sum, score) => sum + score, 0);
            const average = total / student.scores.length;

            return {
                name: student.name,
                scores: student.scores,
                average: Number(average.toFixed(2)),
                grade: getLetterGrade(average)
            };
        });

        // Save the calculated result as formatted JSON.
        await fs.writeFile(outputPath, JSON.stringify(results, null, 2), 'utf8');

        console.log('Week 14 · Student Grade Calculator');
        console.table(results);
        console.log(`Saved ${results.length} student records to grades.json`);
    } catch (error) {
        console.error('Grade calculation failed:', error.message);
        process.exitCode = 1;
    }
}

calculateGrades();
