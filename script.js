document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".rsvp-form");

    form.addEventListener("submit", (e) => {
        // Find the selected attendance radio option
        const selectedAttendance = document.querySelector('input[name="Attendance"]:checked');
        
        if (!selectedAttendance) {
            e.preventDefault();
            alert("Please select whether you will be attending or celebrating from afar.");
            return;
        }

        // Optional: Change button text to show it's working
        const submitBtn = document.querySelector(".submit-btn");
        submitBtn.innerText = "Sending Confirmation...";
        submitBtn.style.disabled = true;
    });
});