const gmailInput = document.querySelector("#gmail_input");
const gmailButton = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const regEx = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
  if (regEx.test(gmailInput.value)) {
    gmailResult.style.color = "green";
    gmailResult.textContent = "ok";
  } else {
    gmailResult.style.color = "red";
    gmailResult.textContent = "not ok";
  }
});

const parentBlock = document.querySelector(".parent_block");
const childBlock = document.querySelector(".child_block");

let positionX = 0;
let positionY = 0;

const maxHeight = parentBlock.clientHeight - childBlock.clientHeight;
const maxWidth = parentBlock.clientWidth - childBlock.clientWidth;
const recursion = () => {
  if (positionX < maxWidth && positionY === 0) {
    positionX++;
    childBlock.style.left = `${positionX}px`;
  } else if (positionY < maxHeight && positionX >= maxWidth) {
    positionY++;
    childBlock.style.top = `${positionY}px`;
  } else if (positionY >= maxHeight && positionX > 0) {
    positionX--;
    childBlock.style.left = `${positionX}px`;
  } else if (positionX === 0 && positionY > 0) {
    positionY--;
    childBlock.style.top = `${positionY}px`;
  }
  requestAnimationFrame(recursion);
};

recursion();

const start = document.querySelector("#start");
const stop = document.querySelector("#stop");
const reset = document.querySelector("#reset");
const time = document.querySelector("#seconds");

let counter = 0;
let interval;

start.addEventListener("click", () => {
  clearInterval(interval);
  interval = setInterval(() => {
    counter++;
    time.textContent = counter;
  }, 1000);
});

stop.addEventListener("click", () => {
  clearInterval(interval);
});

reset.addEventListener("click", () => {
  clearInterval(interval);
  counter = 0;
  time.textContent = counter;
});

function delay(value, ms, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      shouldFail
        ? reject(new Error(`Ошибка при обработке: ${value}`))
        : resolve(value);
    }, ms);
  });
}

delay(1, 500)
  .then((num) => {
    console.log("Шаг 1:", num);
    return delay(num + 1, 500, true);
  })
  .then((num2) => {
    console.log("Шаг 2:", num2);
    return delay(num2 + 1, 500);
  })
  .then((num3) => {
    console.log("Шаг 3:", num3);
  })
  .catch((err) => {
    console.error("Поймали ошибку:", err.message);
  })
  .finally(() => {
    console.log("Цепочка завершена (finally)");
  });

async function runSecondTask() {
  try {
    const first = await delay(1, 500);
    console.log("1 шаг:", first);

    const second = await delay(first + 1, 500, true);
    console.log("2 шаг:", second);

    const third = await delay(second + 1, 500);
    console.log("3 шаг:", third);
  } catch (err) {
    console.log("Поймали ошибку:", err.message);
  } finally {
    console.log("Конец цепочки");
  }
  const items = ["a", "b", "c", "d"];
  const results = [];

  for (const item of items) {
    try {
      const value = await delay(item, 500, Math.random() > 0.7);
      results.push({ value, error: null });
    } catch (err) {
      results.push({ value: null, error: err.message });
    }
  }

  console.log("Итог по массиву:", results);
}
async function runThirdTask() {
  try {
    const all = await Promise.all([
      delay("первый", 300),
      delay("второй", 600, true),
      delay("третий", 1000),
      delay("четвертый", 200),
    ]);
    console.log("Все выполнены:", all);
  } catch (err) {
    console.log("Promise.all прервался:", err.message);
  }

  const settled = await Promise.allSettled([
    delay("первый", 300),
    delay("второй", 600, true),
    delay("третий", 400),
    delay("четвертый", 200, true),
  ]);

  const succeeded = settled
    .filter((res) => res.status === "fulfilled")
    .map((res) => res.value);

  const failed = settled
    .filter((res) => res.status === "rejected")
    .map((res) => res.reason.message);

  console.log("Успешные:", succeeded);
  console.log("С ошибкой:", failed);

  try {
    const winner = await Promise.race([
      delay("Данные загружены", 2000),
      delay("Время вышло", 500, true),
    ]);
    console.log("Успел первым:", winner);
  } catch (err) {
    console.log("Гонка не удалась:", err.message);
  }
}
async function runTasks() {
  await runSecondTask();
  await runThirdTask();
}

runTasks();

const charactersList = document.querySelector(".characters-list");

const request = new XMLHttpRequest();
request.open("GET", "../data/characters.json");
request.setRequestHeader("Content-type", "application/json");
request.send();

request.onload = () => {
  const characters = JSON.parse(request.response);

  characters.forEach((person) => {
    const card = document.createElement("div");
    card.setAttribute("class", "character-card");

    card.innerHTML = `
            <div class="character-photo">
                <img src="${person.person_photo}" alt="${person.name}">
            </div>
            <h3>${person.name}</h3>
            <span>Возраст: ${person.age}</span>
        `;

    charactersList.append(card);
  });
};
const regForm = document.querySelector('#reg-form')
const agreeCheckbox = document.querySelector('#agree')
const btnFormData = document.querySelector('#btn-formdata')
const formStatus = document.querySelector('#form-status')

const POSTS_URL = 'https://' + 'jsonplaceholder.typicode.com/posts'

const validateForm = () => {
    if (!agreeCheckbox.checked) {
        formStatus.style.color = 'red'
        formStatus.textContent = 'Поставьте галочку согласия на обработку данных!'
        return false
    }

    const formData = new FormData(regForm)
    for (const [key, value] of formData.entries()) {
        if (!value.trim()) {
            formStatus.style.color = 'red'
            formStatus.textContent = `Заполните поле: ${key}`
            return false
        }
    }

    return true
}

const sendRequest = async (options) => {
    try {
        formStatus.style.color = 'orange'
        formStatus.textContent = 'Отправка...'

        const response = await fetch(POSTS_URL, options)

        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`)
        }

        const result = await response.json()
        console.log('Ответ сервера:', result)

        formStatus.style.color = 'lime'
        formStatus.textContent = 'Успешно отправлено!'
        regForm.reset()
    } catch (error) {
        console.error('Ошибка отправки:', error)
        formStatus.style.color = 'red'
        formStatus.textContent = error.message || 'Ошибка сети при отправке запроса'
    }
}

regForm.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!validateForm()) return

    const formData = new FormData(regForm)
    const jsonData = Object.fromEntries(formData.entries())

    sendRequest({
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(jsonData)
    })
})

btnFormData.addEventListener('click', () => {
    if (!validateForm()) return

    const formData = new FormData(regForm)

    sendRequest({
        method: 'POST',
        body: formData
    })
})
