document.addEventListener('DOMContentLoaded', () => {
    const choiceBtns = document.querySelectorAll('.choice-btn');
    const emuHeader = document.getElementById('emuHeader');
    const modal = document.getElementById('passwordModal');
    const passwordInput = document.getElementById('passwordInput');
    const submitPasswordBtn = document.getElementById('submitPasswordBtn');
    const errorMsg = document.getElementById('errorMsg');

    const cutsceneOverlay = document.getElementById('cutsceneOverlay');
    const cinematicImg = document.getElementById('cinematicImg');
    const cinematicAudio = document.getElementById('cinematicAudio');
    const deletedAlert = document.getElementById('deletedAlert');

    const popupImgSrc = 'assets/justEmu.jfif';

    const imageTimeline = [
        { time: 0.0, src: 'assets/DDLC/1.png' },
        { time: 3.2, src: 'assets/DDLC/2.png' },
        { time: 7.5, src: 'assets/DDLC/3.png' },
        { time: 9.0, src: 'assets/DDLC/4.png' },
        { time: 12.0, src: 'assets/DDLC/5.png' },
        { time: 15.2, src: 'assets/DDLC/6.png' }
    ];

    let popupCount = 0;
    let popupInterval = null;
    let currentZIndex = 100;
    let headerButtonCreated = false;

    function spawnPopup() {
        popupCount++;

        const img = document.createElement('img');
        img.src = popupImgSrc;
        img.classList.add('popup-sticker');

        const imgWidth = 220;
        const imgHeight = 180;
        const headerHeight = 80;

        const maxX = window.innerWidth - imgWidth;
        const maxY = window.innerHeight - imgHeight;

        const randomX = Math.max(0, Math.floor(Math.random() * maxX));
        const randomY = Math.max(headerHeight, Math.floor(Math.random() * (maxY - headerHeight)) + headerHeight);

        img.style.left = `${randomX}px`;
        img.style.top = `${randomY}px`;
        img.style.zIndex = currentZIndex++;

        document.body.appendChild(img);

        if (popupCount >= 6 && !headerButtonCreated) {
            createJustEmuButton();
        }
    }

    choiceBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!popupInterval) {
                spawnPopup();
                popupInterval = setInterval(spawnPopup, 1000);
            }
        });
    });

    function createJustEmuButton() {
        headerButtonCreated = true;
        const justBtn = document.createElement('button');
        justBtn.className = 'just-emu-btn';
        justBtn.textContent = 'just Emu.';

        justBtn.addEventListener('click', () => {
            modal.classList.remove('hidden');
        });

        emuHeader.appendChild(justBtn);
    }

    submitPasswordBtn.addEventListener('click', validatePassword);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') validatePassword();
    });

    function validatePassword() {
        const val = passwordInput.value.trim().toLowerCase();
        if (val === 'emu') {
            modal.classList.add('hidden');
            startGlitchCutscene();
        } else {
            errorMsg.classList.remove('hidden');
        }
    }

    function startGlitchCutscene() {
        document.body.classList.add('frozen');
        if (popupInterval) clearInterval(popupInterval);

        cutsceneOverlay.classList.remove('hidden');
        cinematicAudio.play().catch(() => { });

        let errorDisplayed = false;

        cinematicAudio.addEventListener('timeupdate', () => {
            const currentTime = cinematicAudio.currentTime;

            for (let i = imageTimeline.length - 1; i >= 0; i--) {
                if (currentTime >= imageTimeline[i].time) {
                    if (cinematicImg.getAttribute('data-index') !== String(i)) {
                        cinematicImg.src = imageTimeline[i].src;
                        cinematicImg.setAttribute('data-index', i);
                    }
                    break;
                }
            }

            if (currentTime >= 15.2 && !errorDisplayed) {
                errorDisplayed = true;

                setTimeout(() => {
                    deletedAlert.classList.remove('hidden');

                    setTimeout(() => {
                        window.location.href = 'home.html';
                    }, 2500);
                }, 500);
            }
        });
    }

    cinematicAudio.addEventListener('ended', () => {
        cinematicImg.src = 'assets/DDLC/6.png';
        setTimeout(() => {
            deletedAlert.classList.remove('hidden');
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 2500);
        }, 800);
    });
});