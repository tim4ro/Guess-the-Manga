
const mangaList = [
  {
    title: "Dame Ningen no Aishikata",
    cover: "https://jpbookstore.com/cdn/shop/files/81BBWOMAFiL._SL1500.jpg?v=1716812311&width=800",
    correctTags: ["Office Workers", "Romance"],
    wrongTags: ["School Life", "Mystery"]
  },
  {
    title: "misumisou",
    cover: "https://a.storyblok.com/f/178900/640x896/8a98bef5df/6602f7798fe0fddaa2a7370bb18f9b701500309355_full.jpg/m/640x896",
    correctTags: ["School Life", "Drama"],
    wrongTags: ["Romance", "Slice of Life"]
  },
  {
    title: "Ana Satsujin",
    cover: "https://i.ebayimg.com/images/g/v8EAAOSw3xVgwVwV/s-l1200.jpg",
    correctTags: ["Horror", "Action"],
    wrongTags: ["School Life", "Slow Burn"]
  },
  {
    title: "Arachnid",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlY5wCAj1aFkKnaUghm8XDgFiQpIOOPmm0Gb6N0Y0pYQeSJ3ePCcoc_GEn&s=10",
    correctTags: ["Yuri", "Action"],
    wrongTags: ["Slice of Life", "Monster Girl"]
  },
    {
    title: "Ki-sama wo Koroshitai",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5w2U_A19XLstR83cJjFMmboFsEH19wKLCG9I9CxXVKfZWYh4HuJ_Xi5s9&s=10",
    correctTags: ["Action", "Mystery"],
    wrongTags: ["Gag", "School Life"]
  },
];

let lastIndex = -1; 
let selectedTags = [];
let isSubmitted = false;
let currentManga = null;

function getDailyManga() {
  if (mangaList.length === 1) return mangaList[0];

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * mangaList.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;
  return mangaList[randomIndex];
}


function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initGame() {
  selectedTags = [];
  isSubmitted = false;
  currentManga = getDailyManga();


  document.getElementById("manga-cover").src = currentManga.cover;


  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = "แน่แล้วเดอคับ? (0/2)";
  submitBtn.classList.remove("hidden");

  const resultBox = document.getElementById("result-box");
  resultBox.classList.add("hidden");
  resultBox.innerHTML = "";


  const allTags = shuffleArray([
    ...currentManga.correctTags,
    ...currentManga.wrongTags
  ]);

  const container = document.getElementById("tags-container");
  container.innerHTML = "";

  allTags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.className = "tag-btn";
    btn.textContent = tag;
    btn.addEventListener("click", () => toggleTag(tag, btn));
    container.appendChild(btn);
  });
}

function toggleTag(tag, btnElement) {
  if (isSubmitted) return;

  if (selectedTags.includes(tag)) {

    selectedTags = selectedTags.filter((t) => t !== tag);
    btnElement.classList.remove("selected");
  } else if (selectedTags.length < 2) {

    selectedTags.push(tag);
    btnElement.classList.add("selected");
  }

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.textContent = `แน่แล้วเดอคับ? (${selectedTags.length}/2)`;
  submitBtn.disabled = selectedTags.length !== 2;
}


document.getElementById("submit-btn").addEventListener("click", () => {
  if (selectedTags.length !== 2 || isSubmitted) return;
  isSubmitted = true;

  let correctCount = 0;
  const buttons = document.querySelectorAll(".tag-btn");

  buttons.forEach((btn) => {
    const tag = btn.textContent;
    btn.disabled = true;
    btn.classList.remove("selected");

    if (currentManga.correctTags.includes(tag)) {
      btn.classList.add("correct"); 
      if (selectedTags.includes(tag)) {
        correctCount++;
      }
    } else if (selectedTags.includes(tag)) {
      btn.classList.add("wrong"); 
    }
  });

  document.getElementById("submit-btn").classList.add("hidden");

  const resultBox = document.getElementById("result-box");
  resultBox.classList.remove("hidden");
  resultBox.innerHTML = `
    <strong>ชื่อเรื่อง: ${currentManga.title}</strong><br>
    ตอบถูก <strong>${correctCount} / 2</strong> ข้อ<br>
  `;
});


document.getElementById("dev-next-day").addEventListener("click", () => {
  initGame();
});

initGame();