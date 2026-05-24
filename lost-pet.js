// ===== MODAL =====
const openBtn = document.querySelector(".add-pet-btn");

const modal =
  document.getElementById("reportModal");

const closeBtn =
  document.getElementById("closeModalBtn");

const cancelBtn =
  document.getElementById("cancelModalBtn");

// ===== FORM =====
const form =
  document.querySelector(".lostpet-form");

const petGrid =
  document.getElementById("petGrid");

const petName =
  document.getElementById("petName");

const petLocation =
  document.getElementById("petLocation");

const petImage =
  document.getElementById("petImage");

// ===== OPEN MODAL =====
openBtn.addEventListener("click", () => {

  modal.classList.add("active");

});

// ===== CLOSE MODAL =====
function closeModal() {

  modal.classList.remove("active");

}

closeBtn.addEventListener(
  "click",
  closeModal
);

cancelBtn.addEventListener(
  "click",
  closeModal
);

window.addEventListener("click", (e) => {

  if (e.target === modal) {

    closeModal();

  }

});

// ===== VIEW MODAL =====
const viewModal =
  document.getElementById("viewModal");

const closeViewBtn =
  document.getElementById("closeViewBtn");

const bottomCloseBtn =
  document.getElementById("bottomCloseBtn");

// ===== CLOSE VIEW MODAL =====
function closeViewModal() {

  viewModal.classList.remove("active");

}

closeViewBtn.addEventListener(
  "click",
  closeViewModal
);

bottomCloseBtn.addEventListener(
  "click",
  closeViewModal
);

window.addEventListener("click", (e) => {

  if (e.target === viewModal) {

    closeViewModal();

  }

});

// ===== LOAD SAVED PETS =====
window.addEventListener("DOMContentLoaded", () => {

  const savedPets =
    JSON.parse(
      localStorage.getItem("lostPets")
    ) || [];

  savedPets.forEach((pet) => {

    createPetCard(pet);

  });

});

// ===== CREATE CARD FUNCTION =====
function createPetCard(pet) {

  const card =
    document.createElement("div");

  card.classList.add("pet-card");

  card.innerHTML = `

    <img src="${pet.image}" class="pet-image">

    <div class="pet-info">

      <h3>${pet.name}</h3>

      <p class="location">
        📍 ${pet.location}
      </p>

      <button class="view-btn">
        View Information
      </button>

    </div>

  `;

  // ===== VIEW BUTTON EVENT =====
  const viewBtn =
    card.querySelector(".view-btn");

  viewBtn.addEventListener("click", () => {

    // INSERT DATA
    document.getElementById(
      "viewPetName"
    ).textContent = pet.name;

    document.getElementById(
      "viewPetLocation"
    ).textContent = pet.location;

    document.getElementById(
      "viewPetImage"
    ).src = pet.image;

    // OPEN VIEW MODAL
    viewModal.classList.add("active");

  });

  // ADD CARD
  petGrid.prepend(card);

}

// ===== SUBMIT FORM =====
form.addEventListener("submit", (e) => {

  e.preventDefault();

  // VALIDATION
  if (
    petName.value.trim() === "" ||
    petLocation.value.trim() === "" ||
    !petImage.files[0]
  ) {

    alert(
      "Please complete all required fields."
    );

    return;

  }

  const file =
    petImage.files[0];

  const reader =
    new FileReader();

  reader.onload = function () {

    const petData = {

      name: petName.value,

      location: petLocation.value,

      image: reader.result

    };

    // CREATE CARD
    createPetCard(petData);

    // SAVE TO LOCAL STORAGE
    const savedPets =
      JSON.parse(
        localStorage.getItem("lostPets")
      ) || [];

    savedPets.push(petData);

    localStorage.setItem(
      "lostPets",
      JSON.stringify(savedPets)
    );

    // RESET FORM
    form.reset();

    // CLOSE MODAL
    closeModal();

  };

  reader.readAsDataURL(file);

});