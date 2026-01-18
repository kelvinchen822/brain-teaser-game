// Brain teasers database organized by difficulty
const brainTeasers = {
    easy: [
        { question: "What has hands but cannot clap?", answer: "A clock" },
        { question: "What has a face and two hands but no arms or legs?", answer: "A clock" },
        { question: "What gets wet while drying?", answer: "A towel" },
        { question: "What can you catch but not throw?", answer: "A cold" },
        { question: "What has a neck but no head?", answer: "A bottle" },
        { question: "What goes up but never comes down?", answer: "Your age" },
        { question: "What has legs but cannot walk?", answer: "A table or chair" },
        { question: "What has an eye but cannot see?", answer: "A needle" },
        { question: "What can travel around the world while staying in a corner?", answer: "A stamp" },
        { question: "What has keys but no locks?", answer: "A piano or keyboard" },
        { question: "What runs but never walks?", answer: "Water or a river" },
        { question: "What has a thumb and four fingers but is not alive?", answer: "A glove" },
        { question: "What comes down but never goes up?", answer: "Rain" },
        { question: "What has teeth but cannot bite?", answer: "A comb" },
        { question: "What can fill a room but takes up no space?", answer: "Light" }
    ],
    medium: [
        { question: "I'm tall when I'm young and short when I'm old. What am I?", answer: "A candle" },
        { question: "What begins with T, ends with T, and has T in it?", answer: "A teapot" },
        { question: "The more you take, the more you leave behind. What are they?", answer: "Footsteps" },
        { question: "What goes through towns and over hills but never moves?", answer: "A road" },
        { question: "What has words but never speaks?", answer: "A book" },
        { question: "What can you break without touching it?", answer: "A promise" },
        { question: "What has a head and a tail but no body?", answer: "A coin" },
        { question: "I have cities but no houses, forests but no trees, and water but no fish. What am I?", answer: "A map" },
        { question: "What gets bigger when more is taken away?", answer: "A hole" },
        { question: "What can run but never walks, has a mouth but never talks?", answer: "A river" },
        { question: "What is always in front of you but can't be seen?", answer: "The future" },
        { question: "What belongs to you but others use it more than you do?", answer: "Your name" },
        { question: "What has one head, one foot, and four legs?", answer: "A bed" },
        { question: "What is full of holes but still holds water?", answer: "A sponge" },
        { question: "What can you hold without using your hands?", answer: "Your breath" }
    ],
    hard: [
        { question: "What occurs once in a minute, twice in a moment, but never in a thousand years?", answer: "The letter M" },
        { question: "I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?", answer: "An echo" },
        { question: "What 5-letter word becomes shorter when you add two letters to it?", answer: "Short (becomes shorter)" },
        { question: "What word is spelled wrong in every dictionary?", answer: "Wrong" },
        { question: "The person who makes it doesn't need it. The person who buys it doesn't use it. The person who uses it doesn't know it. What is it?", answer: "A coffin" },
        { question: "I am not alive, but I grow. I don't have lungs, but I need air. What am I?", answer: "Fire" },
        { question: "What can point in every direction but can't reach the destination by itself?", answer: "Your finger" },
        { question: "What disappears as soon as you say its name?", answer: "Silence" },
        { question: "If you drop me, I'm sure to crack, but smile at me and I'll smile back. What am I?", answer: "A mirror" },
        { question: "What has many keys but can't open a single lock?", answer: "A piano" },
        { question: "What building has the most stories?", answer: "A library" },
        { question: "I have branches, but no fruit, trunk, or leaves. What am I?", answer: "A bank" },
        { question: "What is so fragile that saying its name breaks it?", answer: "Silence" },
        { question: "Forward I am heavy, backward I am not. What am I?", answer: "The word TON" },
        { question: "What invention lets you look right through a wall?", answer: "A window" }
    ]
};

// Themed brain teasers generator
function generateThemedTeasers(theme, difficulty, count = 10) {
    const templates = {
        easy: [
            `What ${theme} character has big ears and is a mouse?`,
            `In ${theme}, what magical item grants wishes?`,
            `What ${theme} creature is known for being friendly and helpful?`,
            `What color is most popular in ${theme} stories?`,
            `What ${theme} character loves to sing and dance?`,
            `What ${theme} animal is known for being fast?`,
            `What ${theme} character has magical powers?`,
            `In ${theme}, what do heroes usually search for?`,
            `What ${theme} creature can fly?`,
            `What ${theme} character is the bravest?`
        ],
        medium: [
            `If a ${theme} character can grant three wishes, how many wishes do you have left after using one?`,
            `What ${theme} story teaches us about being kind to others?`,
            `In ${theme}, what happens when you believe in yourself?`,
            `What ${theme} character had to overcome their fears?`,
            `What ${theme} lesson teaches about friendship?`,
            `Which ${theme} character showed that being different is special?`,
            `What ${theme} adventure teaches about working together?`,
            `Which ${theme} story shows that honesty is important?`,
            `What ${theme} character proves that size doesn't matter?`,
            `In ${theme}, what do heroes and heroines have in common?`
        ],
        hard: [
            `How many ${theme} characters can you name that started as something else?`,
            `What ${theme} story has a plot twist you didn't see coming?`,
            `In ${theme}, which character's journey teaches the most valuable lesson?`,
            `What do all ${theme} villains have in common?`,
            `Which ${theme} sidekick is actually the smartest character?`,
            `What ${theme} story would be completely different if one event changed?`,
            `How are ${theme} heroes different from real-life heroes?`,
            `What ${theme} character made the biggest sacrifice?`,
            `Which ${theme} story has the most complex problem to solve?`,
            `What pattern do you notice in most ${theme} adventures?`
        ]
    };

    const answers = {
        easy: [
            "Think about famous characters!",
            "It could be a lamp, wand, or special object!",
            "Many ${theme} creatures are helpful!",
            "Could be blue, pink, or golden!",
            "Almost all of them love music!",
            "Think of racing or running animals!",
            "Wizards, fairies, or magical beings!",
            "Treasure, truth, or friendship!",
            "Birds, dragons, or magical creatures!",
            "The main character usually!"
        ],
        medium: [
            "Two wishes!",
            "Many stories teach kindness!",
            "Good things happen!",
            "Think of characters who were scared!",
            "Working together and loyalty!",
            "Characters who were unique!",
            "Teamwork makes dreams work!",
            "Stories about telling the truth!",
            "Small characters doing big things!",
            "Courage, kindness, and determination!"
        ],
        hard: [
            "Think of transformations!",
            "Consider unexpected endings!",
            "Think about character growth!",
            "They often want power or revenge!",
            "The funny friend is often wise!",
            "One small change can affect everything!",
            "Real heroes don't need magic!",
            "Think of who gave up the most!",
            "Stories with many challenges!",
            "Good vs evil, growth, friendship!"
        ]
    };

    const selected = [];
    const diffTemplates = templates[difficulty];
    const diffAnswers = answers[difficulty];

    for (let i = 0; i < Math.min(count, diffTemplates.length); i++) {
        selected.push({
            question: diffTemplates[i],
            answer: diffAnswers[i]
        });
    }

    return selected;
}

let currentTeasers = [];

// Generate random brain teasers
function generateRandomTeasers() {
    const difficulty = document.getElementById('difficulty').value;
    const teasersPool = brainTeasers[difficulty];

    // Shuffle and pick 10
    const shuffled = [...teasersPool].sort(() => Math.random() - 0.5);
    currentTeasers = shuffled.slice(0, 10);

    displayTeasers();
}

// Generate themed brain teasers
function generateThemedTeasersHandler() {
    const theme = document.getElementById('theme').value.trim();
    const difficulty = document.getElementById('difficulty').value;

    if (!theme) {
        alert('Please enter a theme first!');
        return;
    }

    currentTeasers = generateThemedTeasers(theme, difficulty, 10);
    displayTeasers();
}

// Display brain teasers
function displayTeasers() {
    const container = document.getElementById('teasersContainer');

    container.innerHTML = '';

    currentTeasers.forEach((teaser, index) => {
        const card = document.createElement('div');
        card.className = 'teaser-card';
        card.innerHTML = `
            <div class="teaser-number">Brain Teaser ${index + 1}</div>
            <div class="teaser-question">${teaser.question}</div>
            <button class="btn btn-show-answer" data-index="${index}">Show Answer</button>
            <div class="answer-box" id="answer-${index}" style="display: none;">
                <div class="answer-text">${teaser.answer}</div>
            </div>
        `;
        container.appendChild(card);
    });

    // Add event listeners to all show answer buttons
    document.querySelectorAll('.btn-show-answer').forEach(button => {
        button.addEventListener('click', toggleAnswer);
    });
}

// Toggle individual answer
function toggleAnswer(event) {
    const index = event.target.getAttribute('data-index');
    const answerBox = document.getElementById(`answer-${index}`);
    const button = event.target;

    if (answerBox.style.display === 'none') {
        answerBox.style.display = 'block';
        button.textContent = 'Hide Answer';
    } else {
        answerBox.style.display = 'none';
        button.textContent = 'Show Answer';
    }
}

// Event listeners
document.getElementById('generateRandom').addEventListener('click', generateRandomTeasers);
document.getElementById('generateThemed').addEventListener('click', generateThemedTeasersHandler);

// Generate initial teasers on page load
window.addEventListener('load', generateRandomTeasers);
