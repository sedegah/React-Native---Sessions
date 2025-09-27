function gradeCalculator() {
    const scores = [];
    let total = 0;

    try {
        for (let i = 0; i < 5; i++) {
            let input = prompt(`Enter score for subject ${i + 1} (0–100):`, "");
            if (input === null) throw new Error("Input cancelled.");
            let score = parseInt(input);
            if (isNaN(score) || score < 0 || score > 100) {
                throw new Error(`Invalid input for subject ${i + 1}.`);
            }
            scores.push(score);
            total += score;
        }

        const average = total / scores.length;
        let grade;
        if (average >= 90) grade = "A";
        else if (average >= 80) grade = "B";
        else if (average >= 70) grade = "C";
        else if (average >= 60) grade = "D";
        else grade = "F";

        console.log("Scores:", scores.join(", "));
        console.log("Total:", total);
        console.log("Average:", average.toFixed(2));
        console.log("Grade:", grade);

    } catch (err) {
        console.error("Error:", err.message);
    }
}

gradeCalculator();
