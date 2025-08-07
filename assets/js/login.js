// Submit form when pressing Enter in password field
document.getElementById("password").addEventListener("keyup", function(event) {
   if (event.key === "Enter") {
      event.preventDefault();
      document.getElementById("loginForm").submit();
   }
});