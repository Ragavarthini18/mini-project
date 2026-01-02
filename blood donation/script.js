document.getElementById("donorForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let phone = document.getElementById("phone").value;
    let bloodGroup = document.getElementById("bloodGroup").value;

    alert(`🎉 Thank you ${name}! You have successfully registered as a blood donor ❤️`);

    this.reset();
});
