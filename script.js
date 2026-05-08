const textarea = document.querySelector('.input-box');
const responseContainer = document.querySelector('.response-container');
const userAnswer = document.querySelector('.user-answer');
const responseMessage = document.querySelector('.response-message');
const yesBtn = document.querySelector('.yes-btn');
const noBtn = document.querySelector('.no-btn');
const readyText = document.querySelector('.ready-text');
const choiceButtons = document.querySelector('.choice-buttons');
const yesContainer = document.querySelector('.yes-container');
const noContainer = document.querySelector('.no-container');

const QUOTE_API_URL = "https://api.allorigins.win/raw?url=https://type.fit/api/quotes";
let quotesPool = [];
let lastQuoteIndex = -1;

//THIS IS WHERE THE USER PUTS THEIR SHIT
function getResponseMessage(text) {
    const length = text.trim().length;

    if (length > 300) return "Wow, you've been holding a lot huh?";
    if (length > 150) return "Wow there's a lot there.";
    if (length > 50) return "You've definitely been holding onto this.";
    if (length > 20) return "Sounds like you've been holding this for a bit.";
    return "Short and concise. Right to the point huh?";
}

//TRACKING IF USER PUTS THEIR TRAUMA IN THE BOx
textarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();

        const userText = textarea.value.trim();

        if (userText) {
            document.body.classList.add('hidden-state');

            setTimeout(() => {
                userAnswer.textContent = `"${userText}"`;
                responseMessage.textContent = getResponseMessage(userText);
                responseContainer.classList.add('active');
            }, 1000);
        }
    }
});

// BURN IT OR KEEP IT BUTTONS ARE HERE FOR THE USER TO CLICK, IGNORE THE FACT IS SAYS YES OR NO THAT WAS PLACEHOLDER AND I DON'T WANNA CHANGE IT
yesBtn.addEventListener('click', () => handleChoice('yes'));
noBtn.addEventListener('click', () => handleChoice('no'));

function handleChoice(choice) {
    yesBtn.disabled = true;
    noBtn.disabled = true;

    if (choice === 'yes') {
        userAnswer.classList.add('burning');
    }

    setTimeout(() => {
        readyText.classList.add('fading');
        choiceButtons.classList.add('fading');
        responseMessage.classList.add('fading');

        setTimeout(() => {
            fetchAndDisplayQuote(choice);
        }, 1000);

    }, 2000);
}

async function fetchQuotePool() {
    try {
        const response = await fetch(QUOTE_API_URL);
        if (!response.ok) throw new Error(`Quote API failed: ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Quote API returned invalid JSON");

        quotesPool = data.slice(0, 10).map(item => ({
            text: item.text || "No quote available.",
            author: item.author || "Unknown"
        }));

        if (!quotesPool.length) throw new Error("No quotes returned from API");
        console.log(`Loaded ${quotesPool.length} quotes from API.`);
    } catch (error) {
        console.error("Quote list load failed:", error);
        //backup quotes in case it all goes to shit
        quotesPool = [
            { text: "Let go of what you can't control.", author: "Unknown" },
            { text: "Healing takes time and patience.", author: "Unknown" },
            { text: "You are allowed to grow at your own pace.", author: "Unknown" },
            { text: "Every new beginning is a chance to shine.", author: "Unknown" },
            { text: "Release what no longer serves you.", author: "Unknown" },
            { text: "The moment you accept what troubles you've been given, the door will open.", author: "Rumi" },
            { text: "You don't have to see the whole staircase, just take the first step.", author: "Martin Luther King Jr." },
            { text: "Sometimes letting things go is an act of far greater power than defending or hanging on.", author: "Eckhart Tolle" },
            { text: "Holding on is believing that there's only a past; letting go is knowing that there's a future.", author: "Daphne Rose Kingma" },
            { text: "If you want to fly, you have to give up the things that weigh you down.", author: "Toni Morrison" }
        ];
    }
}

async function getRandomQuote() {
    if (!quotesPool.length) await fetchQuotePool();

    let nextIndex;
    if (quotesPool.length === 1) {
        nextIndex = 0;
    } else {
        do {
            nextIndex = Math.floor(Math.random() * quotesPool.length);
        } while (nextIndex === lastQuoteIndex);
    }

    lastQuoteIndex = nextIndex;
    return quotesPool[nextIndex];
}

window.addEventListener('load', fetchQuotePool);

// THIS IS MY FUNCTION THAT DISPLAYS THE QUOTE IN THE YES OR NO CONTAINER
async function fetchAndDisplayQuote(type) {
    const quote = await getRandomQuote();
    const formatted = `"${quote.text}"\n— ${quote.author}`;

    if (type === 'yes') {
        yesContainer.querySelector('.quote-placeholder').textContent = formatted;
        yesContainer.classList.add('active');
    } else {
        noContainer.querySelector('.quote-placeholder').textContent = formatted;
        noContainer.classList.add('active');
    }
}

// REFRESH THE SCREEN HERE BY CLICKING DA BOX
document.querySelectorAll('.refresh-box').forEach(box => {
    box.addEventListener('click', () => {
        location.reload();
    });
});