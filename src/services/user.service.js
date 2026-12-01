const TMDB_JWT_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YWM2NmE0M2MwYjhiZTdmOTU0ZDJlNWVhNGRhNTJjOCIsIm5iZiI6MTc5NjE1OTc4Mi40MTQsInN1YiI6IjZiMGYzOTI2YWU3NzI3ZTVmMjA5ZjQyMyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.CoU0j93sMM2_x6Y9d0juja50C6eDq6q51CbOsCfCjdE";

export const userRegister = async (email, password) => {
  const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
  const userExists = existingUsers.some((user) => user.email === email);

  if (userExists) {
    throw new Error("User with this email already exists");
  }

  const newUser = {
    id: Date.now(),
    email: email,
    password: password,
  };

  existingUsers.push(newUser);
  localStorage.setItem("users", JSON.stringify(existingUsers));

  return { id: newUser.id, email: newUser.email };
};

export const userLogin = async (email, password, rememberMe = false) => {
  if (!email || !email.trim()) {
    throw new Error("Email is empty");
  }
  if (!password) {
    throw new Error("Password is empty");
  }

  const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

  const foundUser = existingUsers.find(
    (user) => user.email === email.trim() && user.password === password
  );

  if (!foundUser) {
    throw new Error("Invalid email or password");
  }

  const currentUser = { id: foundUser.id, email: foundUser.email };

  localStorage.removeItem("currentUser");
  sessionStorage.removeItem("currentUser");

  if (rememberMe) {
    localStorage.setItem("currentUser", JSON.stringify(currentUser));
  } else {
    sessionStorage.setItem("currentUser", JSON.stringify(currentUser));
  }

  // Зберігаємо JWT-токен у localStorage
  localStorage.setItem("jwtToken", TMDB_JWT_TOKEN);

  return currentUser;
};

export const userLogout = () => {
  localStorage.removeItem("jwtToken");
  localStorage.removeItem("currentUser");
  sessionStorage.removeItem("currentUser");
};

