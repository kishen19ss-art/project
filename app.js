let selectedGoal = "Fat Loss";
let selectedFood = "EGG";
let generatedDietText = "";
let userName = "";
let userEmail = "";

// Initialize EmailJS
(function() {
    // TODO: Replace "YOUR_PUBLIC_KEY" with your actual Public Key from EmailJS dashboard
    emailjs.init("Wf_Zk6ncWnvvJF02K");
})();

function selectGoal(btn) {
    document.querySelectorAll(".btn-group")[0]
        .querySelectorAll(".toggle-btn")
        .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedGoal = btn.innerText;
}

function selectFood(btn) {
    document.querySelectorAll(".btn-group")[1]
        .querySelectorAll(".toggle-btn")
        .forEach(b => b.classList.remove("active", "purple"));
    btn.classList.add("active");
    if (btn.innerText === "EGG") btn.classList.add("purple");
    selectedFood = btn.innerText;
}

function generateDiet() {
    userName = document.getElementById("username").value;
    userEmail = document.getElementById("email").value;
    const weight = document.getElementById("weight").value;

    if (!userName) return alert("Enter your name");
    if (!weight) return alert("Enter your weight");

    const multiplier =
        selectedGoal === "Fat Loss" ? 22 :
        selectedGoal === "Recomp" ? 28 : 35;

    const calories = Math.round(weight * multiplier);
    const protein = Math.round(weight * 2);
    const carbs = Math.round(calories * 0.5 / 4);
    const fats = Math.round(calories * 0.25 / 9);

    const lunchProtein =
        selectedFood === "VEG" ? "Paneer 150g" :
        selectedFood === "EGG" ? "Chicken Breast 160g" :
        "Fish / Chicken 180g";

    const dinnerProtein =
        selectedFood === "VEG" ? "Paneer 120g" :
        selectedFood === "EGG" ? "2 Whole Eggs" :
        "Fish 150g";

    // NAME CARD
    document.getElementById("name-card").style.display = "block";
    document.getElementById("name-card").innerHTML = `
        👤 ${userName} <br>
        🎯 ${selectedGoal} | 🍽 ${selectedFood}
    `;

    document.getElementById("diet-plan").innerHTML = `
        <div class="meal-card">
            <h3>🥣 Breakfast</h3>
            <p>Oats 50g + Whey Protein</p>
        </div>

        <div class="meal-card">
            <h3>🍛 Lunch</h3>
            <p>Rice 150g + ${lunchProtein}</p>
        </div>

        <div class="meal-card">
            <h3>🍎 Snacks</h3>
            <p>Fruits + Nuts</p>
        </div>

        <div class="meal-card">
            <h3>🥗 Dinner</h3>
            <p>Rice 150g + ${dinnerProtein}</p>
        </div>

        <div class="total-card">
            <h3>Daily Totals</h3>
            <p>Calories: ${calories} kcal</p>
            <p>Protein: ${protein} g</p>
            <p>Carbs: ${carbs} g</p>
            <p>Fats: ${fats} g</p>
        </div>
    `;

    generatedDietText = `
KVDFit Diet Plan

Name: ${userName}
Goal: ${selectedGoal}
Food: ${selectedFood}

Calories: ${calories} kcal
Protein: ${protein} g
Carbs: ${carbs} g
Fats: ${fats} g

Breakfast: Oats + Whey
Lunch: Rice + ${lunchProtein}
Snacks: Fruits + Nuts
Dinner: Rice + ${dinnerProtein}
`;

    document.getElementById("generateBtn").style.display = "none";
    document.getElementById("newDietBtn").style.display = "block";
    document.getElementById("downloadBtn").style.display = "block";
}

function resetDiet() {
    document.getElementById("username").value = "";
    document.getElementById("email").value = "";
    document.getElementById("weight").value = "";
    document.getElementById("diet-plan").innerHTML = "";
    document.getElementById("name-card").style.display = "none";
    document.getElementById("generateBtn").style.display = "block";
    document.getElementById("newDietBtn").style.display = "none";
    document.getElementById("downloadBtn").style.display = "none";
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("KVDFit Diet Plan", 20, 20);

    doc.setFontSize(12);
    const lines = doc.splitTextToSize(generatedDietText, 170);
    doc.text(lines, 20, 35);

    doc.save(`${userName}_Diet_Plan.pdf`);

    // Send Email if address is provided
    if (userEmail) {
        const pdfData = doc.output('datauristring').split(',')[1];
        
        const templateParams = {
            to_email: userEmail,
            to_name: userName,
            message: generatedDietText,
            content: pdfData // Pass base64 content for attachment configuration in EmailJS
        };

        emailjs.send('service_p8h10od', 'template_gsfzu3g', templateParams)
            .then(() => alert("PDF downloaded and Email sent successfully!"))
            .catch((err) => alert("PDF downloaded but Email failed: " + JSON.stringify(err)));
    }
}
