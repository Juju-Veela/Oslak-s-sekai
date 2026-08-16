document.addEventListener('DOMContentLoaded', () => {
    let currentStep = 0;
    let timer = null;
    const durationPerStep = 15000; // 10 segundos por cinemática
    let isLoading = false;

    const steps = [
        document.getElementById('step-0'),
        document.getElementById('step-1'),
        document.getElementById('step-2')
    ];

    const container = document.getElementById('introContainer');
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.getElementById('progressBar');
    const loadingPercent = document.getElementById('loadingPercent');
    const loadingText = document.getElementById('loadingText');

    function goToStep(nextIndex) {
        if (isLoading) return; // Si ya está cargando, no hacer nada con taps

        if (currentStep < steps.length && steps[currentStep]) {
            steps[currentStep].classList.remove('active');
        }

        currentStep = nextIndex;

        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            
            clearTimeout(timer);
            timer = setTimeout(() => {
                goToStep(currentStep + 1);
            }, durationPerStep);
        } else {
            // Se terminaron las cinemáticas: Iniciar simulador de carga realista
            clearTimeout(timer);
            startRealisticLoading();
        }
    }

    // SIMULADOR DE CARGA REALISTA CON PAUSAS Y MENSAJES VARIADOS
    function startRealisticLoading() {
        isLoading = true;
        loadingScreen.classList.add('active');

        let progress = 0;
        const statusMessages = [
            { threshold: 0, text: "Searching your Sekai..." },
            { threshold: 25, text: "Bekleyen veriler......" },
            { threshold: 55, text: "Synchronizing voices of Miku & Emu..." },
            { threshold: 80, text: "Bir sürpriz hazırlanıyor..." },
            { threshold: 90, text: "Almost ready..." }
        ];

        function updateProgress() {
            // Incremento variable e impredecible para dar realismo (entre 1% y 7%)
            let increment = Math.floor(Math.random() * 7) + 1;
            
            // Pausas simuladas aleatorias en ciertos puntos (ejemplo: 42%, 78%)
            if ((progress > 40 && progress < 45) || (progress > 75 && progress < 80)) {
                if (Math.random() > 0.4) {
                    increment = 0.5; // desacelera la carga simulando procesamiento real
                }
            }

            progress += increment;

            if (progress > 100) progress = 100;

            // Actualizar interfaz
            progressBar.style.width = progress + '%';
            loadingPercent.textContent = Math.floor(progress) + '%';

            // Actualizar mensaje de estado según el progreso
            for (let msg of statusMessages) {
                if (progress >= msg.threshold) {
                    loadingText.textContent = msg.text;
                }
            }

            if (progress < 100) {
                // Intervalo variable entre actualizaciones (entre 80ms y 250ms)
                let delay = Math.floor(Math.random() * 170) + 80;
                setTimeout(updateProgress, delay);
            } else {
                // Al llegar al 100%, aguarda medio segundo y redirige a Home
                setTimeout(() => {
                    window.location.href = 'home.html';
                }, 600);
            }
        }

        updateProgress();
    }

    // Tap/Click para saltar escenas
    if (container) {
        container.addEventListener('click', () => {
            if (!isLoading) {
                goToStep(currentStep + 1);
            }
        });
    }

    // Iniciar temporizador automáticamente
    timer = setTimeout(() => {
        goToStep(1);
    }, durationPerStep);
});