document.getElementById("myForm").addEventListener("submit", function (event) {
  name = document.getElementById("name").value;
  email = document.getElementById("email").value;
  phone = document.getElementById("phone").value;
  language = Array.from(document.getElementsByName("language")).filter(item => item.checked);

  if(name === "" || email === "" || phone === "" || language === "") {
    alert("Please fill in all fields.");
    event.preventDefault();
    return;
  }
  if(name.length < 3 || !/^[a-zA-Z\s]+$/.test(name)) {
    alert("Name must be at least 3 characters long and contain only letters and spaces.");
    event.preventDefault();
    return;
  }
  if(!email.includes("@") || !email.includes(".")) {
    alert("Please enter a valid email address.");
    event.preventDefault();
    return;
  }
  if(password.length < 8) {
    alert("Password must be at least 8 characters long.");
    event.preventDefault();
    return;
  }
  if(!/^\d{10,15}$/.test(phone)) {
    alert("Please enter a valid 10-digit to 15-digit phone number.");
    event.preventDefault();
    return;
  }
  if(language.length === 0) {
    alert("Please select at least one language.");
    event.preventDefault();
    return;
  }
});
