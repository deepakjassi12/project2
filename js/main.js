// Deepak's Swim School - all the JavaScript for the 3 pages.
// Some of this only runs on one page, so I check the element is there first with if.

//  Program cards (home page) 

// Here we take one program and build its card: photo, title, category, description and the two buttons.
function cardHTML(program) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <img src="${program.image}" class="card-img-top w-100" alt="${program.title} at the pool">
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${program.title}</h3>
          <p class="fg-3">${program.category} · ${program.ageGroup}</p>
          <p>${program.description}</p>
          <div class="card-btn-row">
            <a href="detail.html" class="btn-solid theme-primary">Details</a>
            <button type="button" class="fave-btn" data-id="${program.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </div>
    </div>`;
}

// grabbing the empty spot on the home page where the cards go
const programCards = document.querySelector("#programCards");

// Here we loop through all the programs with map, join them together and put the cards on the page.
if (programCards) {
  programCards.innerHTML = programs.map(cardHTML).join("");
}


// Dark mode (every page)

// Clicking this flips the page between light and dark, then changes the button text and aria-pressed to match.
const modeBtn = document.querySelector("#modeBtn");

modeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  modeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  modeBtn.setAttribute("aria-pressed", goDark);
});


// Saved counter (home page)

// a list to remember which programs are saved, plus the number in the navbar
const savedIds = [];
const savedNum = document.querySelector("#savedNum");

// Only one listener for all the cards. It figures out which Save button got clicked and saves or unsaves it.
if (programCards) {
  programCards.addEventListener("click", event => {
    const btn = event.target.closest(".fave-btn");
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
      savedIds.push(id);
    } else {
      savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedNum.textContent = savedIds.length;
  });
}



// Read more / Show less (detail page)

const moreInfoBtn = document.querySelector("#moreInfoBtn");
const extraInfo = document.querySelector("#extraInfo");

// Here we show or hide the extra paragraph and swap the button between Read more and Show less.
if (moreInfoBtn) {
  moreInfoBtn.addEventListener("click", () => {
    const isHidden = extraInfo.classList.toggle("d-none");
    moreInfoBtn.textContent = isHidden ? "Read more" : "Show less";
    moreInfoBtn.setAttribute("aria-expanded", !isHidden);
  });
}

// Character counter (contact page)

const yourMessage = document.querySelector("#yourMessage");
const letterCount = document.querySelector("#letterCount");

// Each time someone types, we count the letters in the message and update the number under the box.
if (yourMessage) {
  yourMessage.addEventListener("input", () => {
    letterCount.textContent = `${yourMessage.value.length} characters`;
  });
}