$(".switch").on("click", function (e) {
  if ($(e.target).data("layout") == "login") {
    $(".login").show();
    $(".register").hide();
  } else {
    $(".login").hide();
    $(".register").show();
  }
});

let loginButton = $(".login button");
let registerBtn = $(".register button");
let userDetail;
registerBtn.on("click", async function (e) {
  e.preventDefault();
  let username = $(".register").find("#name").val().trim();
  let email = $(".register").find("#email").val().trim();
  let password = $(".register").find("#password").val().trim();
  let cnfPassword = $(".register").find("#Confpassword").val().trim();

  if (
    !username ||
    !email ||
    !password ||
    username == "" ||
    email == "" ||
    password == ""
  ) {
    showPopup("Enter full or Complete details", "erro");
    return;
  }
  if (password !== cnfPassword) {
    showPopup("both password not macthed");
    return;
  }
  username = username.toLowerCase();
  console.log(username);

  let response = await fetch("https://api.freeapi.app/api/v1/users/register", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({
      email,
      password,
      role: "ADMIN",
      username,
    }),
  });

  let data = await response.json();
  console.log(data);
  if (data.statusCode == 200) {
    showPopup(data.message, "success");
    // userDetail = data.data.user;
    localStorage.setItem("userDetails", JSON.stringify(data.data.user));
    showUserProfile(data.data.user);
  } else {
    showPopup(data.error[0], "error");
    return;
  }
});

loginButton.on("click", async function (e) {
  e.preventDefault();
  let username = $(".login").find("#name").val().trim();
  let email = $(".login").find("#email").val().trim();
  let password = $(".login").find("#password").val().trim();

  if (!username || !password || username == "" || password == "") {
    showPopup("Enter full or Complete details", "error");
    return;
  }

  username = username.toLowerCase();

  let response = await fetch("https://api.freeapi.app/api/v1/users/login", {
    method: "POST",

    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ password, username }),
  });

  let data = await response.json();
  console.log(data);
  if (data.statusCode == 200) {
    showPopup(data.message, "success");
    // userDetail = data.data.user;
    localStorage.setItem("userDetails", JSON.stringify(data.data.user));
    showUserProfile(data.data.user);
  } else {
    showPopup(data.message, "error");
    return;
  }
});

function showPopup(message, type = "success") {
  const popup = document.getElementById("popup");

  // Set message
  popup.textContent = message;

  // Reset classes
  popup.className =
    "fixed top-5 right-5 px-4 py-3 rounded-lg shadow-lg text-white transition-all duration-300";

  // Add color based on type
  if (type === "error") {
    popup.classList.add("bg-red-500");
  } else {
    popup.classList.add("bg-green-500");
  }

  // Show popup
  popup.classList.remove("opacity-0", "translate-y-[-20px]");
  popup.classList.add("opacity-100", "translate-y-0");

  // Hide after 2 seconds
  setTimeout(() => {
    popup.classList.remove("opacity-100", "translate-y-0");
    popup.classList.add("opacity-0", "translate-y-[-20px]");
  }, 2000);
}

function showUserProfile(users) {
  $(".userProfile .avatar img").attr("src", "/profile.png");
  $(".userProfile .userName").text(users.username);
  $(".userProfile .email").text(users.email);
  $(".userProfile .role").text(users.role);
  $(".userProfile").show();
  $(".login, .register").hide();
}

$(".pfpLogout").on("click", async function () {
  const url = "https://api.freeapi.app/api/v1/users/logout";
  const options = { method: "POST", headers: { accept: "application/json" } };

  try {
    const response = await fetch(url, options);
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
  localStorage.removeItem("userDetails");
  $(".userProfile").hide();
  $(".login").show();
});

window.addEventListener("load", () => {
  let users = localStorage.getItem("userDetails");
  if (users) {
    users = JSON.parse(users);
    showUserProfile(users);
    $(".userProfile").show();
  }
  // console.log(showUserProfile);
});
