const tabContBlock = document.querySelectorAll(".tab_content_block");
const tabContItem = document.querySelectorAll(".tab_content_item");
const tabContItems = document.querySelector(".tab_content_items");

const hideTabContent = () => {
  tabContBlock.forEach((item) => {
    item.style.display = "none";
  });
  tabContItem.forEach((item) => {
    item.classList.remove("tab_content_item_active");
  });
};

const showTabContent = (index = 0) => {
  tabContBlock[index].style.display = "block";
  tabContItem[index].classList.add("tab_content_item_active");
};

hideTabContent();
showTabContent();
let currentIndex = 0;
tabContItems.addEventListener("click", (event) => {
  if (event.target.classList.contains("tab_content_item")) {
    tabContItem.forEach((item, index) => {
      if (event.target === item) {
        currentIndex = index;
        hideTabContent();
        showTabContent(currentIndex);
        startAutoSlider();
      }
    });
  }
});
let sliderInterval;
const startAutoSlider = () => {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => {
    currentIndex++;

    if (currentIndex >= tabContBlock.length) {
      currentIndex = 0;
    }
    hideTabContent();
    showTabContent(currentIndex);
  }, 3000);
};
startAutoSlider();

fetch("../data/bio.json")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  });

const card = document.querySelector(".card");
const btnPrev = document.querySelector("#btn-prev");
const btnNext = document.querySelector("#btn-next");

let cardId = 1;

const fetchTodo = (id) => {
  fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
    .then((response) => response.json())
    .then((data) => {
      card.innerHTML = `
                <p>${data.title}</p>
                <p style="color: ${data.completed ? "green" : "red"}">${data.completed}</p>
                <span>${data.id}</span>
            `;
    });
};

fetchTodo(cardId);

btnNext.onclick = () => {
  if (cardId >= 200) {
    cardId = 1;
  } else {
    cardId++;
  }
  fetchTodo(cardId);
};

btnPrev.onclick = () => {
  if (cardId <= 1) {
    cardId = 200;
  } else {
    cardId--;
  }
  fetchTodo(cardId);
};
