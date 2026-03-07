function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const createElements = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const loadLession = () => {
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((res) => res.json())
    .then((json) => displayLession(json.data));
};
const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => btn.classList.remove("active"));
};
const loadLevelWord = (id) => {
  setTimeout(() => {
    fetch(url2)
      .then((res) => res.json())
      .then((data) => {
        removeActive();
        const clickBtn = document.getElementById(`lesson-btn-${id}`);
        clickBtn.classList.add("active");
        displayWords(data.data);
      });
  }, 900);

  manageSpinner(true);
  const url2 = `https://openapi.programming-hero.com/api/level/${id}`;
  // console.log(url2);
  fetch(url2)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");
      displayWords(data.data);
    });
  // here .......
};
const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};
const displayWordDetails = (word) => {
  console.log(word);
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `  <div class="space-y-5">
        <div>
          <h2 class="font-bold text-2xl">
            ${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})
          </h2>
        </div>
        <div>
          <h2 class="font-bold">${word.meaning}</h2>
          <p>আগ্রহী</p>
        </div>
        <div>
          <h2 class="font-bold">Example</h2>
          <p>
            ${word.sentence}
          </p>
        </div>
        <div>
          <h2 class="font-bold">synonyms</h2>
<div class="">${createElements(word.synonyms)}</div>
        </div>
        <div class="modal-action">
          <form method="dialog">
            <!-- if there is a button in form, it will close the modal -->
            <button class="btn">Close</button>
          </form>
        </div>
        </div>`;
  document.getElementById("word_modal").showModal();
};
const displayWords = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
    
          <div
        class="text-center col-span-full rounded-xl py-10 space-y-6 fonts-bangla"
      >
            <img class="mx-auto" src="./assets/alert-error.png" alt="" />
        <p class="text-xl font-medium text-gray-400">
          এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
        </p>
        <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান</h2>
      </div>`;
  }
  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `      <div
        class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4"
      >
        <h2 class="font-bold text-2xl">${word.word ? word.word : "দুঃখিত, কোনো শব্দ পাওয়া যায়নি"}</h2>
        <p class="font-semibold">Meaning /Pronounciation</p>
        <div class="fonts-bangla text-2xl font-semibold">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "Pronunciation পাওয়া যায়নি"}"</div>
        <div class="flex justify-between items-center">
          <button onclick="loadWordDetail(${word.id})" class="btn btn-soft btn-primary">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button onclick="pronounceWord('${word.word}')" class="btn btn-soft btn-primary">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>`;
    wordContainer.append(card);
  });
  manageSpinner(false);
};
const displayLession = (lessions) => {
  const getlessions = document.getElementById("level-container");

  getlessions.innerHTML = "";
  for (const lession of lessions) {
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `<button id="lesson-btn-${lession.level_no}" onclick="loadLevelWord(${lession.level_no})" class="btn btn-outline btn-primary lesson-btn"
                ><span><i class="fa-brands fa-leanpub"></i></span>Lesson-${lession.level_no}</button
              >`;
    getlessions.append(btnDiv);
  }
};
loadLession();

document.getElementById("btn-search").addEventListener("click", () => {
  removeActive();
  const input = document.getElementById("input-search");
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue);

  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWords = allWords.filter((word) =>
        word.word.toLowerCase().includes(searchValue),
      );

      displayWords(filterWords);
    });
});
