let isValid = (username, password) => {

  if (username === "admin" || (username === "user" && password === "qweasd")) {
    return true;
  } else {
    return false;
  }
} 

console.log(isValid("admin", "pass"));