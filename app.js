async function signIn(username, password) {
  try {
    const response = await fetch("http://192.168.188.73:8888/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    console.log(data);
    return { data: null, error: error.message };
  }
}

async function handleSignIn() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const { data, error } = await signIn(username, password);

  const resultEl = document.getElementById("result");
  if (error) {
    resultEl.textContent = `Error: ${error}`;
  } else {
    resultEl.textContent = JSON.stringify(data, null, 2);
  }
}
