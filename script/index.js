const disp = a => console.log(a);

//speak
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}


const loadJsons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => displayLessions(data.data))
}
loadJsons();
const displayLessions = (data) => {
    //get the container and empty it
    const levelContainer = document.getElementById('level-container')
    levelContainer.innerHTML = ''

    //get into every element
    for (let lession of data) {
        // create element 
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `<button id='lession-btn-${lession.level_no}' onclick="loadLevelWord(${lession.level_no})" class="btn btn-outline btn-primary lession-btn"><i class="fa-solid fa-book-open"></i>Lession -${lession.level_no}</button>
        `
        //    append to container
        levelContainer.appendChild(btnDiv)
    }
}
const removeActive = () => {
    const btnall = document.getElementsByClassName('lession-btn');
    for (const btn of btnall) {
        btn.classList.remove("active");
    }
}
const loadLevelWord = (id) => {
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive();
            const clickedBtn = document.getElementById(`lession-btn-${id}`);
            //check all btn then remove actiove
            clickedBtn.classList.add("active");
            displayLevelWord(data.data)
        });
        

}
const displayLevelWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';
    if (words.length == 0) {
        wordContainer.innerHTML = `
        <div class="text-center col-span-full">
            <img class="mx-auto" src="assets/alert-error.png" alt="">
            <p class="text-xl font-medium text-gray-400 rounded-xl py-10 space-y-6">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="font-bold text-4xl bdfont">নেক্সট Lesson এ যান</h2>
        </div>
        `;
        manageSpinner(false);
        return;
    }
    words.forEach(word => {
        const card = document.createElement('div')
        card.innerHTML = `<div class="Wcard bg-white rounded-xl shadow-sm text-center py-12 px-5 space-y-4">
            <h2 class="font-bold text-xl">${word.word ? word.word : "শব্দ পাওা যায় নি"}</h2>
            <p class="font-semibold">Meaning / pronunciation</p>
            <div class="bdfont text-2xl font-medium">
                "${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "pronunciation পাওয়া যায় নি"}"
            </div>
            <div id="btn-container" class="flex justify-between items-center">
                <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] "><i
                        class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] "><i
                        class="fa-solid fa-volume-high"></i></button>
            </div>
        </div>`
        wordContainer.appendChild(card)
    })
    manageSpinner(false)
}

const loadWordDetail = async (id) => {
    manageSpinner(true)
    url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url)
    const details = await res.json()
    displayWordDetails(details.data)
    


}



const displayWordDetails = (details) => {
    const detailsBox = document.getElementById('details-container')
    detailsBox.innerHTML = `
    <div class="modalCard">
                    <div class="detl space-y-5">
                        <h2 class="text-2xl font-bold text-center">${details.word ? details.word : "শব্দ পাওা যায় নি"} (<i class="fa-solid fa-microphone"></i>:${details.meaning})
                        </h2>
                        <p class="font-bold" >Meaning</p>
                        <p class="font-bold">${details.meaning ? details.meaning : "অর্থ পাওয়া যায়নি"}</p>
                        <h2 class="font-bold">Example</h2>
                        <p class="text-gray-500">${details.sentence ? details.sentence : "have no sentance."}</p>
                        <p class="font-bold">সমার্থক শব্দ গুলো</p>
                        <div class="synnonym flex gap-3">
                            <span class="btn bg-[#00aaff30]">${details.synonyms[0] ? details.synonyms[0] : "no data"}</span><span class="btn bg-[#00aaff30]">${details.synonyms[1] ? details.synonyms[1] : "no data"}
                            </span><span class="btn bg-[#00aaff30]">${details.synonyms[2] ? details.synonyms[2] : "no data"}</span>
                        </div>
                    </div>
                    <div>

                    </div>
                </div>
    `
    document.getElementById('word_modal').showModal();
    manageSpinner(false)

}


//spinner functionn
const manageSpinner = (status) => {
    if (status) {
        document.getElementById("spin").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    }
    else{

        document.getElementById("word-container").classList.remove("hidden")
        document.getElementById("spin").classList.add("hidden")
    }
}

//search functionality

document.getElementById('btn-search').addEventListener('click',()=>{
    removeActive();
    const searchInput = document.getElementById('search-input');
    const search = searchInput.value.trim().toLowerCase();
    searchInput.value ='';
    //load all data 
    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res => res.json())
    .then(data => {
        const allWords = data.data;
        disp(allWords)
        const filterWord = allWords.filter(word=> word.word.toLowerCase().includes(search))
        displayLevelWord(filterWord)
    });


})


