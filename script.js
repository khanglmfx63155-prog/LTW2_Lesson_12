document.querySelector("#show").onclick = function () {
  let inputPass = document.querySelector("#pass");

  if (inputPass.type === "password") {
    inputPass.type = "text";
  } else {
    inputPass.type = "password";
  }
};

document.querySelector("#reset").onclick = function () {
  document.querySelector("#user").value = "";
  document.querySelector("#pass").value = "";
  document.querySelector("#show").checked = false;
  document.querySelector("#pass").type = "password";
};

document.querySelector("#Submit").onclick = function () {
  let user = document.querySelector("#user").value.trim();
  let pass = document.querySelector("#pass").value.trim();

  if (user === "" || pass === "") {
    alert("Vui lòng nhập đầy đủ Username và Password!");
  } else {
    alert("Đăng nhập thành công!");
  }
};
