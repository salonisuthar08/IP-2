 const button = document.getElementById("calculateBtn");
let interval;

button.addEventListener("click", function () {

    const input = document.getElementById("birthDate").value;

    if (!input) {
        alert("Please select date & time");
        return;
    }

    const birthDate = new Date(input);

    if (interval) clearInterval(interval);

    function updateAge() {

        const now = new Date();

        let diff = now - birthDate;

        if (diff < 0) {
            alert("Future date not allowed");
            clearInterval(interval);
            return;
        }

        // Basic Calculations
        const totalSeconds = Math.floor(diff / 1000);
        const totalMinutes = Math.floor(diff / (1000 * 60));
        const totalHours = Math.floor(diff / (1000 * 60 * 60));
        const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
        const totalWeeks = Math.floor(totalDays / 7);

        // Year & Month Accurate Calculation
        let years = now.getFullYear() - birthDate.getFullYear();
        let months = now.getMonth() - birthDate.getMonth();

        if (months < 0) {
            years--;
            months += 12;
        }

        if (now.getDate() < birthDate.getDate()) {
            months--;
            if (months < 0) {
                years--;
                months += 12;
            }
        }

        document.getElementById("result").innerHTML = `
            <p><strong>Years:</strong> ${years}</p>
            <p><strong>Months:</strong> ${years * 12 + months}</p>
            <p><strong>Weeks:</strong> ${totalWeeks}</p>
            <p><strong>Days:</strong> ${totalDays}</p>
            <p><strong>Hours:</strong> ${totalHours}</p>
            <p><strong>Minutes:</strong> ${totalMinutes}</p>
        `;

        document.getElementById("seconds").innerText =
            "Seconds (Live): " + totalSeconds;
    }

    updateAge();
    interval = setInterval(updateAge, 1000);
});