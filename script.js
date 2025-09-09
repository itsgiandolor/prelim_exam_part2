const signupForm = document.getElementById("signupForm");
const ageForm = document.getElementById("ageForm");
const loginForm = document.getElementById("loginForm");
const responseDiv = document.getElementById("response");
const formTitle = document.getElementById("formTitle");
const petForm = document.getElementById("petForm");
const petBtn = document.getElementById("petBtn");
const authKeyForm = document.getElementById("authKeyForm");
const authKeyBtn = document.getElementById("authKeyBtn");
const submitBtn = document.getElementById("submitBtn");
const submitAgeBtn = document.getElementById("submitAgeBtn");
const loginBtn = document.getElementById("loginBtn");
const addPetBtn = document.getElementById("addPetBtn");
const viewPetBtn = document.getElementById("viewPetBtn");
const petDetails = document.getElementById("petDetails");
const viewAllPetsBtn = document.getElementById("viewAllPetsBtn"); // make sure this exists in HTML

let savedUsername = "";
let savedPassword = "";

/* ------------------ SIGNUP HANDLER ------------------ */
signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  savedUsername = document.getElementById("username").value;
  savedPassword = document.getElementById("password").value;

  const payload = { username: savedUsername, password: savedPassword };

  try {
    const res = await fetch("https://prelim-exam.onrender.com/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.id) window.examUserId = data.id;

    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("Age is required")) {
      signupForm.style.display = "none";
      ageForm.style.display = "block";
      formTitle.textContent = "Add Age";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign Up";
  }
});

/* ------------------ AGE HANDLER ------------------ */
ageForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  submitAgeBtn.disabled = true;
  submitAgeBtn.textContent = "Submitting...";

  const age = document.getElementById("age").value;

  try {
    const res = await fetch("https://prelim-exam.onrender.com/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: savedUsername, password: savedPassword, age: Number(age) })
    });

    const data = await res.json();
    if (data.id) window.examUserId = data.id;

    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("login")) {
      ageForm.style.display = "none";
      loginForm.style.display = "block";
      formTitle.textContent = "Log In";
      document.getElementById("loginUsername").value = savedUsername;
      document.getElementById("loginPassword").value = savedPassword;
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    submitAgeBtn.disabled = false;
    submitAgeBtn.textContent = "Add Age";
  }
});

/* ------------------ LOGIN HANDLER ------------------ */
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  loginBtn.disabled = true;
  loginBtn.textContent = "Logging in...";

  const payload = {
    username: document.getElementById("loginUsername").value,
    password: document.getElementById("loginPassword").value
  };

  try {
    const res = await fetch("https://prelim-exam.onrender.com/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.id) window.examUserId = data.id;

    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("authentication")) {
      loginForm.style.display = "none";
      authKeyForm.style.display = "block";
      formTitle.textContent = "Enter Auth Key";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    loginBtn.disabled = false;
    loginBtn.textContent = "Log In";
  }
});

/* ------------------ AUTH KEY HANDLER ------------------ */
authKeyForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  authKeyBtn.disabled = true;
  authKeyBtn.textContent = "Submitting...";

  const payload = { username: savedUsername, password: savedPassword, authKey: document.getElementById("authKey").value };

  try {
    const res = await fetch("https://prelim-exam.onrender.com/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.id) window.examUserId = data.id;

    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("Congrats")) {
      authKeyForm.style.display = "none";
      document.getElementById("editUsernameForm").style.display = "block";
      formTitle.textContent = "Edit Username";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    authKeyBtn.disabled = false;
    authKeyBtn.textContent = "Submit Auth Key";
  }
});

/* ------------------ EDIT USERNAME HANDLER ------------------ */
editUsernameForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  editUsernameBtn.disabled = true;
  editUsernameBtn.textContent = "Updating...";

  const newUsername = document.getElementById("newUsername").value;

  try {
    if (!window.examUserId) throw new Error("User ID not found.");

    const res = await fetch(`https://prelim-exam.onrender.com/users/${window.examUserId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: newUsername })
    });

    const data = await res.json();
    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("Wow!")) {
      editUsernameForm.style.display = "none";
      addPetBtn.style.display = "block"; // show add-pet button
      formTitle.textContent = "Add Pet";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    editUsernameBtn.disabled = false;
    editUsernameBtn.textContent = "Update Username";
  }
});

/* ------------------ ADD PET BUTTON ------------------ */
addPetBtn.addEventListener("click", async () => {
  responseDiv.style.display = "none";

  try {
    const res = await fetch("https://prelim-exam.onrender.com/pets/new", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({})
    });

    const data = await res.json();
    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("ownerId")) {
      addPetBtn.style.display = "none";
      petForm.style.display = "block";
      formTitle.textContent = "Add Pet";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  }
});

/* ------------------ PET FORM HANDLER ------------------ */
petForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  petBtn.disabled = true;
  petBtn.textContent = "Saving...";

  const payload = {
    ownerId: document.getElementById("ownerId").value,
    name: document.getElementById("petName").value,
    type: document.getElementById("petType").value
  };

  try {
    const res = await fetch("https://prelim-exam.onrender.com/pets/new", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    if (data.message?.includes("view your pet")) {
      petForm.style.display = "none";
      viewPetBtn.style.display = "block";
      formTitle.textContent = "Your Pet";
    }
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    petBtn.disabled = false;
    petBtn.textContent = "Save Pet";
  }
});

/* ------------------ VIEW PET HANDLER ------------------ */
viewPetBtn.addEventListener("click", async () => {
  responseDiv.style.display = "none";
  petDetails.style.display = "none";
  viewPetBtn.disabled = true;
  viewPetBtn.textContent = "Fetching...";

  try {
    if (!window.examUserId) throw new Error("User ID not found.");

    const res = await fetch(`https://prelim-exam.onrender.com/users/${window.examUserId}/pets`);
    const data = await res.json();

    if (data.pets?.length > 0) {
      const pet = data.pets[0];
      window.examPetId = pet._id; // save pet ID

      petDetails.style.display = "block";
      petDetails.textContent =
        `Pet ID: ${pet._id}\n` +
        `Name: ${pet.name}\n` +
        `Type: ${pet.type}`;
    } else {
      petDetails.style.display = "block";
      petDetails.textContent = "No pets found.";
    }

    viewAllPetsBtn.style.display = "block"; // reveal button for next step
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    viewPetBtn.disabled = false;
    viewPetBtn.textContent = "View Pet";
  }
});

/* ------------------ VIEW ALL PETS HANDLER ------------------ */
const paginationControls = document.getElementById("paginationControls");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");

let allPets = [];
let currentPage = 1;
const petsPerPage = 5;

viewAllPetsBtn.addEventListener("click", async () => {
  responseDiv.style.display = "none";
  viewAllPetsBtn.disabled = true;
  viewAllPetsBtn.textContent = "Fetching...";

  try {
    if (!window.examUserId) throw new Error("User ID not found.");

    const res = await fetch(`https://prelim-exam.onrender.com/pets?userId=${window.examUserId}`);
    const data = await res.json();

    if (data.message && data.message.includes("not authorized")) {
      roleForm.style.display = "block";
      formTitle.textContent = "Change Role";
      responseDiv.style.display = "block";
      responseDiv.textContent = JSON.stringify(data, null, 2);
      return;
    }

    if (data.pets && Array.isArray(data.pets)) {
      allPets = data.pets;
      currentPage = 1;
      renderPetsPage();
    }

  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    viewAllPetsBtn.disabled = false;
    viewAllPetsBtn.textContent = "View All Pets";
  }
});

function renderPetsPage() {
  const start = (currentPage - 1) * petsPerPage;
  const end = start + petsPerPage;
  const petsToShow = allPets.slice(start, end);

  petDetails.style.display = "block";
  petDetails.textContent = petsToShow.map(pet =>
    `Pet ID: ${pet._id}\nName: ${pet.name}\nType: ${pet.type}\n`
  ).join("\n");

  paginationControls.style.display = "block";
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = end >= allPets.length;
}

prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderPetsPage();
  }
});

nextPageBtn.addEventListener("click", () => {
  if (currentPage * petsPerPage < allPets.length) {
    currentPage++;
    renderPetsPage();
  }
});

/* ------------------ UPDATE ROLE HANDLER ------------------ */
const roleForm = document.getElementById("roleForm");
const roleBtn = document.getElementById("roleBtn");

roleForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  responseDiv.style.display = "none";
  roleBtn.disabled = true;
  roleBtn.textContent = "Updating...";

  const newRole = document.getElementById("newRole").value;

  try {
    if (!window.examUserId) throw new Error("User ID not found.");

    const res = await fetch(`https://prelim-exam.onrender.com/users/${window.examUserId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole })
    });

    const data = await res.json();
    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    // If role is updated to "admin", show View Pet Count button
    if (newRole === "admin") {
      viewPetCountBtn.style.display = "inline-block";
    }

  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    roleBtn.disabled = false;
    roleBtn.textContent = "Update Role";
  }
});

// ------------------ VIEW PET COUNT STATS ------------------
let viewPetCountBtn = document.createElement("button");
viewPetCountBtn.textContent = "View Pet Count Stats";
viewPetCountBtn.style.display = "none";
document.getElementById("dynamicButtons").appendChild(viewPetCountBtn);

viewPetCountBtn.addEventListener("click", async () => {
  // Hide everything else
  viewAllPetsBtn.style.display = "none";
  roleForm.style.display = "none";
  paginationControls.style.display = "none";
  petDetails.style.display = "none";
  viewPetBtn.style.display = "none";

  responseDiv.style.display = "none";
  viewPetCountBtn.disabled = true;
  viewPetCountBtn.textContent = "Fetching...";

  try {
    const res = await fetch("https://prelim-exam.onrender.com/stats/pets/count");
    const data = await res.json();

    responseDiv.style.display = "block";
    responseDiv.textContent = JSON.stringify(data, null, 2);

    // Show Delete a Pet button
    let deletePetBtn = document.createElement("button");
    deletePetBtn.textContent = "Delete a Pet";
    deletePetBtn.id = "deletePetBtn";
    document.getElementById("dynamicButtons").appendChild(deletePetBtn);

    deletePetBtn.addEventListener("click", async () => {
      deletePetBtn.disabled = true;
      deletePetBtn.textContent = "Deleting...";

      try {
        const res = await fetch(`https://prelim-exam.onrender.com/pets/${window.examPetId}`, {
          method: "DELETE"
        });
        const data = await res.json();

        responseDiv.textContent = JSON.stringify(data, null, 2);
        // Hide View Pet Count button
        viewPetCountBtn.style.display = "none";
        deletePetBtn.style.display = "none";

        // Show View Users Ages button
        let viewUsersAgesBtn = document.createElement("button");
        viewUsersAgesBtn.textContent = "View Users Ages Stats";
        document.getElementById("dynamicButtons").appendChild(viewUsersAgesBtn);

        viewUsersAgesBtn.addEventListener("click", async () => {
          viewUsersAgesBtn.disabled = true;
          viewUsersAgesBtn.textContent = "Fetching...";

          const res = await fetch("https://prelim-exam.onrender.com/stats/users/ages");
          const data = await res.json();

          responseDiv.style.display = "block";
          responseDiv.textContent = JSON.stringify(data, null, 2);

          viewUsersAgesBtn.style.display = "none";

          // Show View Users Count button
          let viewUsersCountBtn = document.createElement("button");
          viewUsersCountBtn.textContent = "View Users Count Stats";
          document.getElementById("dynamicButtons").appendChild(viewUsersCountBtn);

          viewUsersCountBtn.addEventListener("click", async () => {
            viewUsersCountBtn.disabled = true;
            viewUsersCountBtn.textContent = "Fetching...";

            const res = await fetch("https://prelim-exam.onrender.com/stats/users/count");
            const data = await res.json();

            responseDiv.style.display = "block";
            responseDiv.textContent = JSON.stringify(data, null, 2);
            viewUsersCountBtn.style.display = "none";

            // Show Logout button
            let logoutBtn = document.createElement("button");
            logoutBtn.textContent = "Logout";
            document.getElementById("dynamicButtons").appendChild(logoutBtn);

            logoutBtn.addEventListener("click", async () => {
              logoutBtn.disabled = true;
              logoutBtn.textContent = "Logging out...";

              const res = await fetch("https://prelim-exam.onrender.com/logout", { method: "POST" });
              const data = await res.json();

              responseDiv.style.display = "block";
              responseDiv.textContent = JSON.stringify(data, null, 2);
              logoutBtn.style.display = "none";
            });
          });
        });
      } catch (err) {
        responseDiv.style.display = "block";
        responseDiv.textContent = "Error: " + err.message;
      }
    });
  } catch (err) {
    responseDiv.style.display = "block";
    responseDiv.textContent = "Error: " + err.message;
  } finally {
    viewPetCountBtn.disabled = false;
    viewPetCountBtn.textContent = "View Pet Count Stats";
  }
});
