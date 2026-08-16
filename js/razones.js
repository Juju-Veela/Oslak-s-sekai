document.addEventListener('DOMContentLoaded', () => {
    const razones = [
        " 1. I love your name, it sounds funny (in a good way).",
        " 2. I love your hair, it’s so pretty, I want to mess it up.",
        " 3. I love how you try to speak English and it doesn't come out right, I mean it does, but in a cute way.",
        " 4. I love when you talk, I might not understand a thing and I still love listening to you.",
        " 5. I love when you swear, you turned out just like your girlfriend.",
        " 6. I love how you try to do full combos and it doesn't work out, and you start talking all angry.",
        " 7. I love your laugh, it's so silly that when you laugh I go quiet just to listen to it.",
        " 8. I love your fanatism for Miku, invaluable.",
        " 9. I love your style of dressing, it's literally one of my favorites.",
        " 10. I love the crazy ways you play (with one hand or going crazy trying a blind FC).",
        " 11. I love your determination, I even envy it.",
        " 12. I love how you say 'Emuuuu~ ☺' in the middle of a live, it's so cute...",
        " 13. I love how you're shy (when it suits you).",
        " 14. I love how, just as shy as you are, you transform into someone bold.",
        " 15. I love how you let me tease you, I swear thank you.",
        " 16. I love how despite everything, you keep going forward.",
        " 17. I love the patience you have for everything (especially for me).",
        " 18. I love that you love it when I talk a lot.",
        " 19. I love that even if I don't understand anything, I could listen to you talk about math all day.",
        " 20. I love your totally random anecdotes.",
        " 21. I love how, even if you don't want to, you stay on calls with me.",
        " 22. I love how you don't pressure me to do calls constantly, I really value that.",
        " 23. I love that whenever you have a pillow you think of me (me too hehe).",
        " 24. I love that you're a noob.",
        " 25. I love that you tell me your everyday things and also the ones that require trust to tell.",
        " 26. I love that you're such a pro. (if that's what your fingers do, I don't even want to imagine when-).",
        " 27. I love that you care about me.",
        " 28. I love that you didn't say I talk too much, that my voice was ugly, or that it sounded weird.",
        " 29. I love when you hum songs and especially when you say 'popopo...' ",
        " 30. I love that you do sports and go out for a better version of yourself.",
        " 31. I love that out of nowhere you turn into a fish.",
        " 32. I love that you don't care if I look ugly.",
        " 33. I love that you play Roblox with me even if you're really bad at it.",
        " 34. I love that you're paranoid about 'you know what' and you're always right...",
        " 35. I love that you're jealous.",
        " 36. I love that you're MY husband.",
        " 37. I love that we have so much in common.",
        " 38. I love that you leave me smiling like an idiot.",
        " 39. I love that you're the Miku to my Emu (39 = Miku).",
        " 40. I love waking up and seeing your messages.",
        " 41. I love that you have photos of us in MySekai.",
        " 42. I love when you start a live (not when it seems like you wait for me to be busy to go live).",
        " 43. I love when we criticize Vocaloid 'fans' (they only know Teto).",
        " 44. I love that in the future you want to sleep with me and with our daughter, Miku plushie.",
        " 45. I love that you let me vent and you don't judge, you listen.",
        " 46. I love how your last name sounds on me.",
        " 47. I love that you're stubborn.",
        " 48. I love your pictures.",
        " 49. I love that you noticed me that time.",
        " 50. And above all, I love loving you because you will always be the ideal one in my eyes. And I would spend every last cent and energy to make you happy."
    ];

    const emuSilencioSrc = "assets/silencio.png";
    const emuHablandoSrc = "assets/hablando.png";

    let currentIndex = 0;
    let isFirstClick = true;
    let silenceTimer = null;

    const reasonDisplay = document.getElementById('reasonDisplay');
    const startMessage = document.getElementById('startMessage');
    const imageWrapper = document.getElementById('imageWrapper');
    const emuImg = document.getElementById('emuImg');
    const reasonNumber = document.getElementById('reasonNumber');
    const reasonText = document.getElementById('reasonText');
    const nextBtn = document.getElementById('nextBtn');

    function animateEmuTalk(durationMs = 2000) {
        emuImg.src = emuHablandoSrc;

        imageWrapper.classList.remove('bounce');
        void imageWrapper.offsetWidth;
        imageWrapper.classList.add('bounce');

        clearTimeout(silenceTimer);
        silenceTimer = setTimeout(() => {
            emuImg.src = emuSilencioSrc;
        }, durationMs);
    }

    nextBtn.addEventListener('click', () => {
        if (isFirstClick) {
            startMessage.classList.add('hidden');
            reasonDisplay.classList.remove('hidden');

            reasonNumber.textContent = `Neden #${currentIndex + 1}`;
            reasonText.textContent = razones[currentIndex];

            nextBtn.textContent = "Sıradaki Neden (Siguiente Razón) ➔";
            isFirstClick = false;
        } else {
            currentIndex = (currentIndex + 1) % razones.length;

            reasonNumber.textContent = `Neden #${currentIndex + 1}`;
            reasonText.textContent = razones[currentIndex];
        }

        animateEmuTalk(2000);
    });
});