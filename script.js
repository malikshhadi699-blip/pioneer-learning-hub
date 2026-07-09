function buyCourse(course) {
    let msg = "I want to buy " + course;
    window.open("https://wa.me/923000000000?text=" + encodeURIComponent(msg));
}

function submitForm(event) {
    event.preventDefault();
    document.getElementById("msg").innerText = "Registration Successful! We will contact you.";
}
