/* Sound Creation Loop */
const all_sounds = [];

for (let i = 0; i < 13; i++) {
    all_sounds[i] = new Audio(`sound/zodiac-sound-${i + 1}.mp3`);
}

/* Stop Sounds Function */
function stop_sounds() {
    for (const sound of all_sounds) {
        sound.pause();
        sound.currentTime = 0;
    }
}

const zodiac_signs = [
    {
        name: 'The Fallen Angel',
        artist: 'Alexandre Cabanel',
        year: 1847,
        start_month: 12,
        start_day: 22,
        end_month: 1,
        end_day: 19,

        sound: all_sounds[0],
        image: 'painting/jan.webp',
        text: 'You are always aiming for something bigger and rarely settle for less. You like having a plan, setting goals, and seeing things through. Remember to enjoy where you are instead of always focusing on whats next.'
    },
    {
        name: 'The Swing',
        artist: 'Jean-Honoré Fragonard',
        year: 1767,
        start_month: 1,
        start_day: 20,
        end_month: 2,
        end_day: 18,

        sound: all_sounds[1],
        image: 'painting/feb.webp',
        text: 'Youre a hopeless romantic with an appreciation for the little things. You love a good love story, meaningful gestures, and perhaps a little bit of drama. Dont let your expectations get in the way of enjoying whats right in front of you.'
    },
    {
        name: 'Self-Portrait with Head Bowed',
        artist: 'Egon Schiele',
        year: 1912,
        start_month: 2,
        start_day: 19,
        end_month: 3,
        end_day: 20,

        sound: all_sounds[2],
        image: 'painting/mar.webp',
        text: 'Youre always looking for something new to keep you entertained. You get bored easily, have a million thoughts running through your head, and rarely sit still for long. Its okay to slow down. Not everything needs to happen all at once.'
    },
    {
        name: 'Cold Sugar Lemonade',
        artist: 'Misha Bart',
        year: 2026,
        start_month: 3,
        start_day: 21,
        end_month: 4,
        end_day: 19,

        sound: all_sounds[3],
        image: 'painting/apr.webp',
        text: 'You know how to have a good time and dont take yourself too seriously. Youre spontaneous, lighthearted, and probably the reason your group chat never goes quiet. Keep your sense of humor, but remember when its time to be serious.'
    },
    {
        name: 'Circe Offering the Cup to Ulysses',
        artist: 'John William Waterhouse',
        year: 1891,
        start_month: 4,
        start_day: 20,
        end_month: 5,
        end_day: 20,

        sound: all_sounds[4],
        image: 'painting/may.webp',
        text: 'Youre confident, outspoken, and not afraid to stand out. You know what you want and arent particularly interested in following everyone elses lead. Confidence is great, but theres always something to learn from other perspectives.'
    },
    {
        name: 'Dogs Playing Poker',
        artist: 'Cassius Marcellus Coolidge',
        year: 1903,
        start_month: 5,
        start_day: 21,
        end_month: 6,
        end_day: 20,

        sound: all_sounds[5],
        image: 'painting/jun.webp',
        text: 'Youre pretty unbothered and dont let every little thing get to you. While everyone else is losing their minds, youre probably wondering what the problem is. A little urgency never hurt anyone. Sometimes its good to get moving.'
    },
    {
        name: 'The Cyclops',
        artist: 'Odilon Redon',
        year: 1914,
        start_month: 6,
        start_day: 21,
        end_month: 7,
        end_day: 22,

        sound: all_sounds[6],
        image: 'painting/jul.webp',
        text: 'Your imagination rarely takes a day off. Youre full of ideas, see things a little differently, and tend to find inspiration in the most unexpected places. Dont let your ideas stay ideas. Pick one and see where it takes you.'
    },
    {
        name: 'The Good Samaritan',
        artist: 'Vincent Van Gogh',
        year: 1890,
        start_month: 7,
        start_day: 23,
        end_month: 8,
        end_day: 22,

        sound: all_sounds[7],
        image: 'painting/aug.webp',
        text: 'You have a soft spot for people and tend to put others before yourself. Youre thoughtful, understanding, and usually the person friends turn to when they need someone. Dont forget to give yourself the same care you give everyone else.'
    },
    {
        name: 'El Jaleo',
        artist: 'John Singer Sargent',
        year: 1882,
        start_month: 8,
        start_day: 23,
        end_month: 9,
        end_day: 22,

        sound: all_sounds[8],
        image: 'painting/sep.webp',
        text: 'You have a way of making yourself noticed without necessarily trying. Youre sociable, expressive, and seem to get along with just about anyone. You dont always have to be the one entertaining everyone. Let others take the spotlight sometimes.'
    },
    {
        name: 'The Garden of Earthly Delights',
        artist: 'Hieronymus Bosch',
        year: 1510,
        start_month: 9,
        start_day: 23,
        end_month: 10,
        end_day: 22,

        sound: all_sounds[9],
        image: 'painting/oct.webp',
        text: 'Youre a little unconventional and see the world through your own lens. You enjoy the strange, the silly, and anything that makes everyday life a little more interesting. Keep your imagination alive, but dont lose sight of reality along the way.'
    },
    {
        name: 'L.H.O.O.Q.',
        artist: 'Marcel Duchamp',
        year: 1919,
        start_month: 10,
        start_day: 23,
        end_month: 11,
        end_day: 21,

        sound: all_sounds[10],
        image: 'painting/nov.jpg',
        text: 'Youre not exactly an open book. You keep a little to yourself, enjoy observing others, and have a knack for keeping people guessing. Let people in once in a while. Not everyone needs to solve a mystery to get to know you.'
    },
    {
        name: 'The Joy of Life',
        artist: 'Henri Matisse',
        year: 1905,
        start_month: 11,
        start_day: 22,
        end_month: 12,
        end_day: 21,

        sound: all_sounds[11],
        image: 'painting/dec.webp',
        text: 'Youre always up for trying something different and rarely shy away from a new experience. You like keeping things interesting and arent afraid of a little uncertainty. Say yes to new experiences, but you dont have to say yes to everything.'
    },
    
];
const invalid_birthday = {
    name: 'Laughing Fool',
    artist: 'Jacob Cornelisz van Oostsanen',
    year: 1533,
    sound: all_sounds[12],
    image: 'painting/thi.webp',
    text: 'A grinning fool, eccentric and mischievous. You keep things interesting, but maybe think twice before making your next questionable decision.'
};


/* HTML --> JS */
const month_input = document.querySelector("#month");
const day_input = document.querySelector("#day");
const submit_form = document.querySelector("#submit_form");
const art_display = document.querySelector("#art_display");
const sign_buttons = document.querySelector("#sign_buttons");
const art_description = document.querySelector("#art_description");
const help_button = document.querySelector("#help_button");
const help_screen = document.querySelector("#help_screen");
const close_help = document.querySelector("#close_help");
const home_page = document.querySelector("#home_page");
const next_help = document.querySelector("#next_help");
const help_text = document.querySelector("#help_text");

/* Help Button */
/* Instruction Counter */
let help_step = 1;

help_button.addEventListener('click', function() {
    help_step = 1;
    help_screen.classList.remove('hidden');

    art_display.classList.add('hide');
    art_description.classList.add('hide');
    sign_buttons.classList.add('hide');
    home_page.classList.remove('hide');
help_text.textContent = 'Select your birth month and day, then press Submit.';
});

close_help.addEventListener('click', function() {
    help_screen.classList.add('hidden');

    home_page.classList.remove('hide');
    art_display.classList.remove('hide');
    art_description.classList.remove('hide');
    sign_buttons.classList.remove('hide');
    sign_buttons.classList.remove('highlight');
});

next_help.addEventListener('click', function() {
    help_step++;

    if (help_step === 2) {
        home_page.classList.add('hide');
        art_display.classList.remove('hide');
        art_description.classList.remove('hide');

        help_text.textContent = 'Your painting and personality description will appear here.';

    } else if (help_step === 3) {
        art_display.classList.add('hide');
        art_description.classList.add('hide');
        sign_buttons.classList.remove('hide');
        sign_buttons.classList.add('highlight');

        help_text.textContent = 'Explore other paintings by clicking the buttons below.';
    }
     else if (help_step === 4) {
    help_screen.classList.add('hidden');

    home_page.classList.remove('hide');
    art_display.classList.remove('hide');
    art_description.classList.remove('hide');
    sign_buttons.classList.remove('hide');
    sign_buttons.classList.remove('highlight');
    }
});

/* Turn month_input & day_input into value (event handler) */
function user_birthday(event) {
    event.preventDefault();
    const month = Number(month_input.value);
    const day = Number(day_input.value);

    let painting;
    if (valid_birthday(month, day)) {
        painting = compare_birthday(month, day);
    } else {
        painting = invalid_birthday;
    }

    /* Erase Previous Content*/
    art_display.textContent = '';
    art_description.textContent = '';

/* Turn Results into elements */
    const result = document.createElement('h2');
    result.textContent = painting.name;
    art_description.appendChild(result);

    const credit = document.createElement('p')
    credit.classList.add('credit');
    credit.textContent = painting.artist + ' (' + painting.year + ')';
    art_description.appendChild(credit);

    const img = document.createElement('img');
    img.src = painting.image;
    img.alt = painting.name;
    art_display.appendChild(img);

    const description = document.createElement('p');
    description.textContent = painting.text;
    art_description.appendChild(description);

    stop_sounds();
    painting.sound.play();
}

/* Listens for submit button to be pressed (event listener) */
submit_form.addEventListener('submit',user_birthday);

/* lowercase for variables */
/* Loop to match input date agaisnt start_month & start_day... */
function compare_birthday(month, day) {
    for (const Birthdate of zodiac_signs) {
        const user_start_month = month === Birthdate.start_month && day >= Birthdate.start_day
        const user_end_month = month === Birthdate.end_month && day <= Birthdate.end_day

        if (user_start_month || user_end_month) {
            return Birthdate
        }
    }
}

/* Check if Birthday is Valid or Invalid */
function valid_birthday(month, day) {
    const days_in_month = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    return month >= 1 && month <= 12 &&
           day >= 1 && day <= days_in_month[month - 1];
}

/* All About Buttons */
for (const sign of zodiac_signs) {
    const button = document.createElement('button');
    button.textContent = sign.name;

    button.addEventListener('click', function() {
        art_display.textContent = '';
        art_description.textContent = '';
        stop_sounds();
        sign.sound.play();

        const result = document.createElement('h2');
            result.textContent = sign.name;
            art_description.appendChild(result);

        const credit = document.createElement('p')
        credit.classList.add('credit');
        credit.textContent = sign.artist + ' (' + sign.year + ')';
        art_description.appendChild(credit);

        const img = document.createElement('img');
            img.src = sign.image;
            img.alt = sign.name;
            art_display.appendChild(img);

        const description = document.createElement('p');
        description.textContent = sign.text;
        art_description.appendChild(description);
    });

    sign_buttons.appendChild(button);
}


/* Painting Interaction Function */
function play_sound(sign) {
    console.log(sign.sound);
}
function play_img(sign) {
    console.log(sign.image);
}
function play_text(sign) {
    console.log(sign.text);
}