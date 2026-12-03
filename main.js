/* Sign Audio Objs */
const capricorn_sound = new Audio('sound/zodiac-sound-1.mp3');
const aquarius_sound = new Audio('sound/zodiac-sound-2.mp3');
const pisces_sound = new Audio('sound/zodiac-sound-3.mp3');
const aries_sound = new Audio('sound/zodiac-sound-4.mp3');
const taurus_sound = new Audio('sound/zodiac-sound-5.mp3');
const gemini_sound = new Audio('sound/zodiac-sound-6.mp3');
const cancer_sound = new Audio('sound/zodiac-sound-7.mp3');
const leo_sound = new Audio('sound/zodiac-sound-8.mp3');
const virgo_sound = new Audio('sound/zodiac-sound-9.mp3');
const libra_sound = new Audio('sound/zodiac-sound-10.mp3');
const scorpio_sound = new Audio('sound/zodiac-sound-11.mp3');
const sagittarius_sound = new Audio('sound/zodiac-sound-12.mp3');
const fool_sound = new Audio('sound/zodiac-sound-13.mp3');

const all_sounds = [
    capricorn_sound,
    aquarius_sound,
    pisces_sound,
    aries_sound,
    taurus_sound,
    gemini_sound,
    cancer_sound,
    leo_sound,
    virgo_sound,
    libra_sound,
    scorpio_sound,
    sagittarius_sound,
    fool_sound,
]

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
        start_month: 12,
        start_day: 22,
        end_month: 1,
        end_day: 19,

        sound: capricorn_sound,
        image: 'painting/jan.webp',
        text: 'You are always aiming for something bigger and rarely settle for less. You like having a plan, setting goals, and seeing things through. Remember to enjoy where you are instead of always focusing on whats next.'
    },
    {
        name: 'The Swing',
        start_month: 1,
        start_day: 20,
        end_month: 2,
        end_day: 18,

        sound: aquarius_sound,
        image: 'painting/feb.webp',
        text: 'Youre a hopeless romantic with an appreciation for the little things. You love a good love story, meaningful gestures, and perhaps a little bit of drama. Dont let your expectations get in the way of enjoying whats right in front of you.'
    },
    {
        name: 'The Dance of Life',
        start_month: 2,
        start_day: 19,
        end_month: 3,
        end_day: 20,

        sound: pisces_sound,
        image: 'painting/mar.webp',
        text: 'Youre always looking for something new to keep you entertained. You get bored easily, have a million thoughts running through your head, and rarely sit still for long. Its okay to slow down. Not everything needs to happen all at once.'
    },
    {
        name: 'Untitled (Dance)',
        start_month: 3,
        start_day: 21,
        end_month: 4,
        end_day: 19,

        sound: aries_sound,
        image: 'painting/apr.webp',
        text: 'You know how to have a good time and dont take yourself too seriously. Youre spontaneous, lighthearted, and probably the reason your group chat never goes quiet. Keep your sense of humor, but remember when its time to be serious.'
    },
    {
        name: 'The Birth of Venus',
        start_month: 4,
        start_day: 20,
        end_month: 5,
        end_day: 20,

        sound: taurus_sound,
        image: 'painting/may.webp',
        text: 'Youre confident, outspoken, and not afraid to stand out. You know what you want and arent particularly interested in following everyone elses lead. Confidence is great, but theres always something to learn from other perspectives.'
    },
    {
        name: 'The Sleeping Gypsy',
        start_month: 5,
        start_day: 21,
        end_month: 6,
        end_day: 20,

        sound: gemini_sound,
        image: 'painting/jun.webp',
        text: 'Youre pretty unbothered and dont let every little thing get to you. While everyone else is losing their minds, youre probably wondering what the problem is. A little urgency never hurt anyone. Sometimes its good to get moving.'
    },
    {
        name: 'The Cyclops',
        start_month: 6,
        start_day: 21,
        end_month: 7,
        end_day: 22,

        sound: cancer_sound,
        image: 'painting/jul.webp',
        text: 'Your imagination rarely takes a day off. Youre full of ideas, see things a little differently, and tend to find inspiration in the most unexpected places. Dont let your ideas stay ideas. Pick one and see where it takes you.'
    },
    {
        name: 'The Good Samaritan',
        start_month: 7,
        start_day: 23,
        end_month: 8,
        end_day: 22,

        sound: leo_sound,
        image: 'painting/aug.webp',
        text: 'You have a soft spot for people and tend to put others before yourself. Youre thoughtful, understanding, and usually the person friends turn to when they need someone. Dont forget to give yourself the same care you give everyone else.'
    },
    {
        name: 'El Jaleo',
        start_month: 8,
        start_day: 23,
        end_month: 9,
        end_day: 22,

        sound: virgo_sound,
        image: 'painting/sep.webp',
        text: 'You have a way of making yourself noticed without necessarily trying. Youre sociable, expressive, and seem to get along with just about anyone. You dont always have to be the one entertaining everyone. Let others take the spotlight sometimes.'
    },
    {
        name: 'The Garden of Earthly Delights',
        start_month: 9,
        start_day: 23,
        end_month: 10,
        end_day: 22,

        sound: libra_sound,
        image: 'painting/oct.webp',
        text: 'Youre a little unconventional and see the world through your own lens. You enjoy the strange, the silly, and anything that makes everyday life a little more interesting. Keep your imagination alive, but dont lose sight of reality along the way.'
    },
    {
        name: 'L.H.O.O.Q.',
        start_month: 10,
        start_day: 23,
        end_month: 11,
        end_day: 21,

        sound: scorpio_sound,
        image: 'painting/nov.webp',
        text: 'Youre not exactly an open book. You keep a little to yourself, enjoy observing others, and have a knack for keeping people guessing. Let people in once in a while. Not everyone needs to solve a mystery to get to know you.'
    },
    {
        name: 'The Joy of Life',
        start_month: 11,
        start_day: 22,
        end_month: 12,
        end_day: 21,

        sound: sagittarius_sound,
        image: 'painting/dec.webp',
        text: 'Youre always up for trying something different and rarely shy away from a new experience. You like keeping things interesting and arent afraid of a little uncertainty. Say yes to new experiences, but you dont have to say yes to everything.'
    },
    
];
const invalid_birthday = {
    name: 'Laughing Fool',
    sound: fool_sound,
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
    art_display.appendChild(result);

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
/*     console.log(valid_birthday(2, 30));
    console.log(valid_birthday(10, 25)); */

/* All About Buttons */
for (const sign of zodiac_signs) {
    const button = document.createElement('button');
    button.textContent = sign.name;

    button.addEventListener('click', function() {
        art_display.textContent = '';
        art_description.textContent = '';

        stop_sounds();
        sign.sound.play();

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

/* 
function all_signs() {
    for (const Birthdate of zodiac_signs) {
        console.log(`Your birthdate is ${Birthdate.name}`)
        const li = document.createElement('li');
        li.textContent = `${Birthdate.name}`;
        art_display.appendChild(li);
    }
}
all_signs() */