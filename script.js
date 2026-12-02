
function exploreCourses() {
    document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
    });
}

function enroll(course) {
    alert("Thank you for choosing " + course + "!");
}

function sendMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all the fields!");
    } else {
        alert("Thank you, " + name + "! Your message has been submitted.");

        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
    }
}
