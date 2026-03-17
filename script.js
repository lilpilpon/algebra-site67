
/***********************
 * ТАЙМЕР
 ***********************/
let timerElement = document.getElementById("timer");
let timerInterval = null;

if (timerElement) {
  let minutesStart = parseInt(timerElement.dataset.time);

  if (!isNaN(minutesStart)) {
    let time = minutesStart * 60;

    timerInterval = setInterval(() => {
      let minutes = Math.floor(time / 60);
      let seconds = time % 60;
      if (seconds < 10) seconds = "0" + seconds;

      timerElement.textContent = `${minutes}:${seconds}`;

      if (time <= 300) {
        timerElement.style.background = "#fee2e2";
        timerElement.style.color = "#b91c1c";
      }

      if (time <= 0) {
        clearInterval(timerInterval);
        alert("Время вышло!");
      }

      time--;
    }, 1000);
  }
}

/***********************
 * ПРОВЕРКА ТЕСТА / КОНТРОЛЬНОЙ
 ***********************/
function checkAll() {
  let inputs = document.querySelectorAll("input[data-answer]");
  let correct = 0;

  let result = document.getElementById("result");
  let rec = document.getElementById("recommendation-box");
let earned = correct * 100;
  if (inputs.length === 0) {
    if (result) result.textContent = "Задания не найдены";
    return;
  }

  inputs.forEach(input => {
    input.classList.remove("correct", "wrong");

    const old = input.nextElementSibling;
    if (old && old.classList.contains("answer")) old.remove();

    const correctAnswer = input.dataset.answer;

    if (input.value.trim() === correctAnswer) {
      input.classList.add("correct");
      correct++;
    } else {
      input.classList.add("wrong");
      const div = document.createElement("div");
      div.className = "answer";
      div.textContent = "Правильный ответ: " + correctAnswer;
      input.after(div);
    }
  });

  let percent = Math.round((correct / inputs.length) * 100);

  if (result) {
    result.textContent = `Результат: ${correct} из ${inputs.length} (${percent}%)`;
  }

  if (rec) {
    if (percent >= 80) {
      rec.innerHTML = "✅ Отличная работа! Можно переходить дальше.";
    } else if (percent >= 50) {
      rec.innerHTML = "⚠️ Есть ошибки. Рекомендуется повторить тему.";
    } else {
      rec.innerHTML = "❗️ Низкий результат. Изучи конспекты и попробуй снова.";
    }
  }

  // ====== ЗАПРЕТ ПОВТОРА ======
  const testId = location.pathname; 

  if (!localStorage.getItem("completed_" + testId)) {
  let difficulty = document.getElementById("difficultySelect")?.value;

let multiplier = 10;
if (difficulty === "medium") multiplier = 20;
if (difficulty === "hard") multiplier = 40;

let earned = correct * multiplier;
    addPoints(earned);
    showPointsAnimation(earned);
let level = Math.floor(points / 1000) + 1;
levelDisplay.textContent = "Уровень " + level;

progressBar.style.width = (points % 1000) / 10 + "%";
    localStorage.setItem("completed_" + testId, "true");
  } else {
    if (result) {
      result.innerHTML += "<br>Баллы уже начислены ранее.";
    }
  }
let topic = document.querySelector("h2")?.textContent;
if (topic) {
  let stats = JSON.parse(localStorage.getItem("stats")) || {};
  stats[topic] = (stats[topic] || 0) + correct;
  localStorage.setItem("stats", JSON.stringify(stats));
}
  if (timerInterval) {
    clearInterval(timerInterval);
  }
  checkAchievements();
}

/***********************
 * ПОИСК ПО ТЕМАМ
 ***********************/
const topics = [
  { title: "Рациональные уравнения и неравенства", link: "conspects.html#rational" },
  { title: "Степенная функция", link: "conspects.html#power" },
  { title: "Корень n-й степени", link: "conspects.html#root" },
  { title: "Показательная функция", link: "conspects.html#exponential" },
  { title: "Логарифмическая функция", link: "conspects.html#logarithmic" },
  { title: "Тригонометрия", link: "conspects.html#trigonometry" },
  { title: "Прогрессии", link: "conspects.html#sequences" }
];

const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

if (searchInput && searchResults) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    searchResults.innerHTML = "";
    if (!value) return;

    topics
      .filter(t => t.title.toLowerCase().includes(value))
      .forEach(t => {
        const div = document.createElement("div");
        div.className = "search-item";
        div.textContent = t.title;
        div.onclick = () => location.href = t.link;
        searchResults.appendChild(div);
      });
  });
}
function finishTest() {
  let questions = document.querySelectorAll(".question");
  let correct = 0;

  questions.forEach(q => {
    let answer = q.dataset.answer;
    let input = q.querySelector("input:checked, input[type='text']");
    
    if (!input) return;

    let value = input.value.trim();

    if (value === answer) {
      correct++;
    }
  });

  let result = document.getElementById("result");
  result.textContent = `Правильных ответов: ${correct} из ${questions.length}`;
}
const toggle = document.getElementById("themeToggle");

if (toggle) {
  // Проверка сохранённой темы
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggle.textContent = "☀️";
  }

  toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      localStorage.setItem("theme", "dark");
      toggle.textContent = "☀️";
    } else {
      localStorage.setItem("theme", "light");
      toggle.textContent = "🌙";
    }
  });
}
const canvas = document.getElementById("graphCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");

  const width = canvas.width;
  const height = canvas.height;

  // Оси
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.moveTo(width / 2, 0);
  ctx.lineTo(width / 2, height);
  ctx.strokeStyle = "#94a3b8";
  ctx.stroke();

  // График y = x^2
  ctx.beginPath();
  ctx.strokeStyle = "#2563eb";

  for (let x = -10; x <= 10; x += 0.1) {
    let y = x * x;

    let canvasX = width / 2 + x * 20;
    let canvasY = height / 2 - y * 5;

    ctx.lineTo(canvasX, canvasY);
  }

  ctx.stroke();
}
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}
let points = localStorage.getItem("points") || 0;
points = parseInt(points);

const pointsDisplay = document.getElementById("pointsDisplay");
const progressBar = document.getElementById("progressBar");
const levelDisplay = document.getElementById("levelDisplay");

if (pointsDisplay) {
  pointsDisplay.textContent = points;

  let level = "Новичок";
  let progress = points;

  if (points >= 50) level = "Продвинутый";
  if (points >= 150) level = "Эксперт";
  if (points >= 300) level = "Мастер";

  progressBar.style.width = (points % 100) + "%";
  levelDisplay.textContent = level;
}

function addPoints(amount) {
  points += amount;
  localStorage.setItem("points", points);

  const pointsDisplay = document.getElementById("pointsDisplay");
  const progressBar = document.getElementById("progressBar");
  const levelDisplay = document.getElementById("levelDisplay");

  if (pointsDisplay) pointsDisplay.textContent = points;
  if (progressBar) progressBar.style.width = (points % 100) + "%";

  if (levelDisplay) {
    let level = "Новичок";
    if (points >= 50) level = "Продвинутый";
    if (points >= 150) level = "Эксперт";
    if (points >= 300) level = "Мастер";
    levelDisplay.textContent = level;
  }
}
function showPointsAnimation(points) {
  const popup = document.createElement("div");
  popup.className = "points-popup";
  popup.textContent = "+" + points + " баллов 🎉";

  document.body.appendChild(popup);

  setTimeout(() => {
    popup.remove();
  }, 2000);
}
function checkAchievements() {
  let achievements = JSON.parse(localStorage.getItem("achievements")) || [];
  let newAchievement = null;

  if (points >= 50 && !achievements.includes("50")) {
    achievements.push("50");
    newAchievement = "🎉 Первые 50 баллов!";
  }

  if (points >= 150 && !achievements.includes("150")) {
    achievements.push("150");
    newAchievement = "🔥 150 баллов — серьёзный уровень!";
  }

  if (points >= 300 && !achievements.includes("300")) {
    achievements.push("300");
    newAchievement = "👑 300 баллов — Мастер алгебры!";
  }

  localStorage.setItem("achievements", JSON.stringify(achievements));

  if (newAchievement) {
    showPointsAnimation(newAchievement);
  }

  displayAchievements();
}

function displayAchievements() {
  const list = document.getElementById("achievementsList");
  if (!list) return;

  let achievements = JSON.parse(localStorage.getItem("achievements")) || [];

  list.innerHTML = "";

  if (achievements.length === 0) {
    list.innerHTML = "<li>Пока достижений нет</li>";
    return;
  }

  achievements.forEach(a => {
    let li = document.createElement("li");
    if (a === "50") li.textContent = "🎉 Первые 50 баллов";
    if (a === "150") li.textContent = "🔥 150 баллов";
    if (a === "300") li.textContent = "👑 300 баллов";
    list.appendChild(li);
  });
}
function updateStreak() {
  const today = new Date().toDateString();
  let lastVisit = localStorage.getItem("lastVisit");
  let streak = parseInt(localStorage.getItem("streak")) || 0;

  if (lastVisit !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if (lastVisit === yesterday.toDateString()) {
      streak++;
    } else {
      streak = 1;
    }

    localStorage.setItem("streak", streak);
    localStorage.setItem("lastVisit", today);
  }

  const streakElement = document.getElementById("streakDisplay");
  if (streakElement) streakElement.textContent = streak;
}

updateStreak();
function displayStats() {
  const list = document.getElementById("statsList");
  if (!list) return;

  let stats = JSON.parse(localStorage.getItem("stats")) || {};
  list.innerHTML = "";

  for (let topic in stats) {
    let li = document.createElement("li");
    li.textContent = topic + ": " + stats[topic] + " правильных ответов";
    list.appendChild(li);
  }
}

displayStats();
function savePlayer() {
  const name = document.getElementById("playerName").value;
  if (!name) return;

  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

  leaderboard.push({ name: name, score: points });
  leaderboard.sort((a, b) => b.score - a.score);

  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

  displayLeaderboard();
}
 function displayLeaderboard() {
  let board = JSON.parse(localStorage.getItem("leaderboard")) || [];
  board.sort((a, b) => b.score - a.score);

  const container = document.getElementById("leaderboard");
  if (!container) return;

  container.innerHTML = "";

  board.slice(0, 10).forEach((player, index) => {
    const div = document.createElement("div");
    div.className = "leader-item";

    let medal = "";
    if (index === 0) medal = "🥇";
    if (index === 1) medal = "🥈";
    if (index === 2) medal = "🥉";

    div.innerHTML = `
      <span>${medal} ${player.name}</span>
      <span>${player.score} XP</span>
    `;

    container.appendChild(div);
  });
}
function generateSmartTasks() {

  const container = document.getElementById("tasks");
  if (!container) {
    console.log("❌ контейнер не найден");
    return;
  }

  container.innerHTML = "";

  const topics = [
    "quadratic",
    "rational",
    "exponential",
    "logarithm",
    "calculate",
    "simplify",
    "progression",
    "function"
  ];

  for (let i = 0; i < 10; i++) {

    const select = document.getElementById("topicSelect");

let chosen = select ? select.value : "any";

let topic = chosen === "any"
  ? topics[Math.floor(Math.random() * topics.length)]
  : chosen;

    let question = "";
    let answer = "";

    switch(topic){

      case "quadratic":
        let x1 = Math.floor(Math.random()*5)+1;
        let x2 = Math.floor(Math.random()*5)+6;
        let b = -(x1+x2);
        let c = x1*x2;
        question=`Решите: x² ${b>=0?"+":""}${b}x ${c>=0?"+":""}${c}=0 (меньший корень)`;
        answer=x1;
        break;

      case "rational":
        let k = Math.floor(Math.random()*5)+2;
        question=`Решите: (x-${k})/(x-1)=2`;
        answer=k+2;
        break;

      case "exponential":
        let p = Math.floor(Math.random()*3)+2;
        question=`Решите: 2^x = ${Math.pow(2,p)}`;
        answer=p;
        break;

      case "logarithm":
        let n = Math.floor(Math.random()*3)+2;
        question=`Решите: log₂(x) = ${n}`;
        answer=Math.pow(2,n);
        break;

      case "calculate":
        let a1 = Math.floor(Math.random()*10)+1;
        let b1 = Math.floor(Math.random()*10)+1;
        question=`Вычислите: ${a1}² + ${b1}²`;
        answer=a1*a1 + b1*b1;
        break;

      case "simplify":
        question=`Упростите: (x² - 9)/(x - 3), x ≠ 3`;
        answer="x+3";
        break;

      case "progression":
        let start = Math.floor(Math.random()*5)+1;
        let d = Math.floor(Math.random()*5)+1;
        question=`Найдите a₅: a₁=${start}, d=${d}`;
        answer=start+4*d;
        break;

      case "function":
        let x = Math.floor(Math.random()*5)+1;
        question=`Найдите y = 2x² при x=${x}`;
        answer=2*x*x;
        break;
    }
    const div = document.createElement("div");
    div.className = "task";

    div.innerHTML = `
      <p><b>Задание ${i + 1}</b></p>
      <p>${question}</p>
      <input type="text" data-answer="${answer}">
    `;

    container.appendChild(div);
  }

  console.log("✅ задания созданы");
}
const btn = document.getElementById("generateBtn");

if (btn) {
  btn.onclick = generateSmartTasks;
}
document.addEventListener("DOMContentLoaded", () => {
  
  const tasks = [
    {
      id: 1,
      generate() {
        // (x − a)/(x + b) = 1
        let a = rand(1, 5);
        let b = rand(1, 5);
        let answer = a + b;
        return {
          text: `1. Решите уравнение: (x − ${a}) / (x + ${b}) = 1`,
          answer
        };
      }
    },

    {
      id: 2,
      generate() {
        let n = [4, 9, 16, 25][rand(0, 3)];
        return {
          text: `2. Найдите значение: √${n}`,
          answer: Math.sqrt(n)
        };
      }
    },

    {
      id: 3,
      generate() {
        let x = rand(-5, 5);
        return {
          text: `3. Значение функции y = x² при x = ${x}`,
          answer: x * x
        };
      }
    },

    {
      id: 4,
      generate() {
        let x = rand(1, 5);
        let value = 2 ** x;
        return {
          text: `4. Решите уравнение: 2ˣ = ${value}`,
          answer: x
        };
      }
    },

    {
      id: 5,
      generate() {
        let base = 2;
        let x = rand(1, 5);
        let value = base ** x;
        return {
          text: `5. log₂ ${value} = ?`,
          answer: x
        };
      }
    },

    {
      id: 6,
      generate() {
        let angles = [0, Math.PI/6, Math.PI/4, Math.PI/3, Math.PI/2];
        let names = ["0", "π/6", "π/4", "π/3", "π/2"];
        let i = rand(0, angles.length - 1);
        return {
          text: `6. sin ${names[i]} = ?`,
          answer: Math.sin(angles[i]).toFixed(2)
        };
      }
    },

    {
      id: 7,
      generate() {
        let a1 = rand(1, 10);
        let d = rand(1, 5);
        return {
          text: `7. Найдите второй член арифметической прогрессии, если a₁ = ${a1}, d = ${d}`,
          answer: a1 + d
        };
      }
    }
  ];

  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  // ВСТАВКА ЗАДАНИЙ В HTML
  const inputs = document.querySelectorAll("input[data-answer]");
  const paragraphs = document.querySelectorAll(".test p");

  tasks.forEach((task, i) => {
    let generated = task.generate();
    paragraphs[i].innerHTML = generated.text;
    inputs[i].dataset.answer = generated.answer;
  });

});
function generateFinalExam() {

  const container = document.getElementById("finalTasks");
  if (!container) return;

  container.innerHTML = "";

  const tasks = [];

  // 1 Квадратное уравнение
  let x1 = Math.floor(Math.random()*5)+1;
  let x2 = Math.floor(Math.random()*5)+6;

  let b = -(x1+x2);
  let c = x1*x2;

  tasks.push({
    q:`Решите квадратное уравнение: x² ${b>=0?"+":""}${b}x ${c>=0?"+":""}${c}=0 (меньший корень)`,
    a:x1
  });

  // 2 Рациональное уравнение
  let a = Math.floor(Math.random()*4)+2;

  tasks.push({
    q:`Решите уравнение: (x-${a})/(x-1)=2`,
    a:2+a
  });

  // 3 Показательное
  let power = Math.floor(Math.random()*3)+3;
  let value = Math.pow(2,power);

  tasks.push({
    q:`Решите уравнение: 2^x = ${value}`,
    a:power
  });

  // 4 Логарифм
  let p = Math.floor(Math.random()*3)+2;

  tasks.push({
    q:`Найдите значение: log₂(${Math.pow(2,p)})`,
    a:p
  });

  // 5 Тригонометрия
  tasks.push({
    q:`Вычислите: sin²x + cos²x`,
    a:1
  });

  // 6 Арифметическая прогрессия
  let a1 = Math.floor(Math.random()*6)+1;
  let d = Math.floor(Math.random()*4)+2;

  tasks.push({
    q:`Найдите 6-й член арифметической прогрессии: a₁=${a1}, d=${d}`,
    a:a1+5*d
  });

  // 7 Сумма прогрессии
  let b1 = Math.floor(Math.random()*5)+1;
  let d2 = Math.floor(Math.random()*3)+1;

  let sum = 5*(2*b1+4*d2)/2;

  tasks.push({
    q:`Найдите сумму первых 5 членов прогрессии: a₁=${b1}, d=${d2}`,
    a:sum
  });

  tasks.forEach((task,i)=>{

    const div=document.createElement("div");
    div.className="task";

    div.innerHTML=`
      <p><b>${i+1}.</b> ${task.q}</p>
      <input type="text" data-answer="${task.a}">
    `;

    container.appendChild(div);

  });

}
document.addEventListener("DOMContentLoaded", generateFinalExam);
document.querySelector('.burger').onclick = () => {
    document.querySelector('.menu').classList.toggle('active');
};
