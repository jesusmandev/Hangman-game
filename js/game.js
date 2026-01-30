/**
 * Juego del Ahorcado - Lógica Principal
 */

class HangmanGame {
    constructor() {
        // Estado del juego
        this.currentWord = '';
        this.currentHint = '';
        this.currentCategory = '';
        this.guessedLetters = new Set();
        this.wrongAttempts = 0;
        this.maxAttempts = 6;
        this.score = 0;
        this.hintUsed = false;
        this.gameOver = false;

        // Emojis para victorias y derrotas
        this.happyEmojis = ['🎉', '🥳', '🎊', '✨', '🌟', '💫', '🏆', '👏', '😄', '🤩', '💪', '🙌'];
        this.sadEmojis = ['😢', '😭', '💔', '😔', '😞', '🥺', '😿', '💧', '🙁', '😥'];

        // Partes del cuerpo en orden
        this.bodyParts = [
            'head',
            'body',
            'left-arm',
            'right-arm',
            'left-leg',
            'right-leg'
        ];

        // Elementos del DOM
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.gameScreen = document.getElementById('game-screen');
        this.startGameBtn = document.getElementById('start-game-btn');
        this.wordDisplay = document.getElementById('word-display');
        this.keyboard = document.getElementById('keyboard');
        this.attemptsDisplay = document.getElementById('attempts');
        this.scoreDisplay = document.getElementById('score');
        this.categoryDisplay = document.getElementById('category');
        this.hintBtn = document.getElementById('hint-btn');
        this.hintText = document.getElementById('hint-text');
        this.newGameBtn = document.getElementById('new-game-btn');
        this.modal = document.getElementById('modal');
        this.modalIcon = document.getElementById('modal-icon');
        this.modalTitle = document.getElementById('modal-title');
        this.modalMessage = document.getElementById('modal-message');
        this.modalWord = document.getElementById('modal-word');
        this.modalBtn = document.getElementById('modal-btn');
        this.emojiContainer = document.getElementById('emoji-container');

        // Inicializar eventos
        this.initEvents();

        // Resetear puntuación a cero al iniciar
        this.resetScore();

        // No iniciar juego automáticamente, esperar al botón "Comenzar"
    }

    /**
     * Inicializa los eventos del juego
     */
    initEvents() {
        // Botón de comenzar juego (Pantalla de bienvenida)
        this.startGameBtn.addEventListener('click', () => this.startGame());

        // Botón de nueva partida
        this.newGameBtn.addEventListener('click', () => this.startNewGame());

        // Botón de pista
        this.hintBtn.addEventListener('click', () => this.showHint());

        // Botón del modal
        this.modalBtn.addEventListener('click', () => {
            this.hideModal();
            this.startNewGame();
        });

        // Eventos de teclado físico
        document.addEventListener('keydown', (e) => {
            if (this.gameOver) return;

            const key = e.key.toUpperCase();
            if (/^[A-ZÑ]$/.test(key)) {
                this.guessLetter(key);
            }
        });
    }

    /**
     * Inicia el juego desde la pantalla de bienvenida
     */
    startGame() {
        // Transición de pantallas
        this.welcomeScreen.classList.add('hidden');
        this.gameScreen.classList.remove('hidden');

        // Iniciar el juego propiamente
        this.startNewGame();
    }

    /**
     * Inicia una nueva partida
     */
    startNewGame() {
        // Obtener nueva palabra
        const wordData = getRandomWord();
        this.currentWord = wordData.word;
        this.currentHint = wordData.hint;
        this.currentCategory = wordData.category;

        // Reiniciar estado
        this.guessedLetters.clear();
        this.wrongAttempts = 0;
        this.hintUsed = false;
        this.gameOver = false;

        // Actualizar UI
        this.updateWordDisplay();
        this.createKeyboard();
        this.updateAttempts();
        this.resetHangman();
        this.categoryDisplay.textContent = this.currentCategory;
        this.hintText.classList.add('hidden');
        this.hintBtn.disabled = false;
    }

    /**
     * Crea el teclado virtual
     */
    createKeyboard() {
        const letters = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
        this.keyboard.innerHTML = '';

        for (const letter of letters) {
            const key = document.createElement('button');
            key.className = 'key';
            key.textContent = letter;
            key.id = `key-${letter}`;
            key.addEventListener('click', () => this.guessLetter(letter));
            this.keyboard.appendChild(key);
        }
    }

    /**
     * Actualiza la visualización de la palabra
     */
    updateWordDisplay() {
        this.wordDisplay.innerHTML = '';

        for (const char of this.currentWord) {
            const letterBox = document.createElement('div');
            letterBox.className = 'letter-box';

            if (char === ' ') {
                letterBox.classList.add('space');
            } else if (this.guessedLetters.has(char)) {
                letterBox.textContent = char;
                letterBox.classList.add('revealed');
            } else {
                letterBox.textContent = '_';
            }

            this.wordDisplay.appendChild(letterBox);
        }
    }

    /**
     * Procesa un intento de letra
     */
    guessLetter(letter) {
        if (this.gameOver || this.guessedLetters.has(letter)) return;

        this.guessedLetters.add(letter);
        const keyElement = document.getElementById(`key-${letter}`);

        // Normalizar letra para comparación (manejar acentos)
        const normalizedWord = this.normalizeString(this.currentWord);
        const normalizedLetter = this.normalizeString(letter);

        if (normalizedWord.includes(normalizedLetter) || this.currentWord.includes(letter)) {
            // Letra correcta
            if (keyElement) {
                keyElement.classList.add('correct');
                keyElement.disabled = true;
            }
            this.updateWordDisplay();

            // Verificar victoria
            if (this.checkWin()) {
                this.handleWin();
            }
        } else {
            // Letra incorrecta
            if (keyElement) {
                keyElement.classList.add('wrong');
                keyElement.disabled = true;
            }
            this.wrongAttempts++;
            this.updateAttempts();
            this.showBodyPart();

            // Verificar derrota
            if (this.wrongAttempts >= this.maxAttempts) {
                this.handleLoss();
            }
        }
    }

    /**
     * Normaliza una cadena removiendo acentos
     */
    normalizeString(str) {
        return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }

    /**
     * Muestra una parte del cuerpo
     */
    showBodyPart() {
        if (this.wrongAttempts <= this.bodyParts.length) {
            const partId = this.bodyParts[this.wrongAttempts - 1];
            const part = document.getElementById(partId);
            if (part) {
                part.classList.remove('hidden');
                part.classList.add('show');
            }
        }

        // Agregar efecto de shake al contenedor del ahorcado
        const hangmanFrame = document.querySelector('.hangman-frame');
        hangmanFrame.classList.add('shake');
        setTimeout(() => hangmanFrame.classList.remove('shake'), 500);
    }

    /**
     * Reinicia el dibujo del ahorcado
     */
    resetHangman() {
        for (const partId of this.bodyParts) {
            const part = document.getElementById(partId);
            if (part) {
                part.classList.add('hidden');
                part.classList.remove('show');
            }
        }
    }

    /**
     * Actualiza el contador de intentos
     */
    updateAttempts() {
        this.attemptsDisplay.textContent = `${this.wrongAttempts} / ${this.maxAttempts}`;
    }

    /**
     * Verifica si el jugador ha ganado
     */
    checkWin() {
        const normalizedWord = this.normalizeString(this.currentWord);

        for (const char of this.currentWord) {
            if (char !== ' ' && !this.guessedLetters.has(char)) {
                // Verificar también con versión normalizada
                const normalizedChar = this.normalizeString(char);
                let found = false;
                for (const guessed of this.guessedLetters) {
                    if (this.normalizeString(guessed) === normalizedChar) {
                        found = true;
                        break;
                    }
                }
                if (!found) return false;
            }
        }
        return true;
    }

    /**
     * Crea emojis flotantes animados
     */
    spawnEmojis(emojis, count = 15) {
        this.emojiContainer.innerHTML = '';

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const emoji = document.createElement('div');
                emoji.className = 'floating-emoji';
                emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                emoji.style.left = Math.random() * 100 + '%';
                emoji.style.bottom = '-50px';
                emoji.style.animationDuration = (2 + Math.random() * 2) + 's';
                this.emojiContainer.appendChild(emoji);

                // Remover después de la animación
                setTimeout(() => emoji.remove(), 4000);
            }, i * 100);
        }
    }

    /**
     * Maneja la victoria
     */
    handleWin() {
        this.gameOver = true;

        // Mostrar emojis de felicidad
        this.spawnEmojis(this.happyEmojis, 20);

        // Calcular puntos (más puntos por menos intentos y sin pista)
        let points = (this.maxAttempts - this.wrongAttempts) * 10;
        if (!this.hintUsed) points += 20;
        this.score += points;
        this.saveScore();
        this.scoreDisplay.textContent = this.score;

        // Mostrar modal de victoria
        setTimeout(() => {
            this.showModal(true, points);
        }, 500);
    }

    /**
     * Maneja la derrota
     */
    handleLoss() {
        this.gameOver = true;

        // Mostrar emojis tristes
        this.spawnEmojis(this.sadEmojis, 15);

        // Restar puntos por perder (mínimo 0)
        let penalty = 20;
        this.score = Math.max(0, this.score - penalty);
        this.scoreDisplay.textContent = this.score;

        // Mostrar modal de derrota
        setTimeout(() => {
            this.showModal(false);
        }, 500);
    }

    /**
     * Muestra la pista
     */
    showHint() {
        if (!this.hintUsed && !this.gameOver) {
            this.hintUsed = true;
            this.hintText.textContent = `💡 Pista: ${this.currentHint}`;
            this.hintText.classList.remove('hidden');
            this.hintBtn.disabled = true;
        }
    }

    /**
     * Muestra el modal de resultado
     */
    showModal(isWin, points = 0) {
        if (isWin) {
            this.modalIcon.textContent = '🎉';
            this.modalTitle.textContent = '¡Felicidades!';
            this.modalMessage.textContent = `¡Has ganado ${points} puntos!`;
        } else {
            this.modalIcon.textContent = '😢';
            this.modalTitle.textContent = '¡Oh no!';
            this.modalMessage.textContent = 'La palabra era:';
        }

        this.modalWord.textContent = this.currentWord;
        this.modal.classList.remove('hidden');
    }

    /**
     * Oculta el modal
     */
    hideModal() {
        this.modal.classList.add('hidden');
    }

    /**
     * Guarda la puntuación en localStorage
     */
    saveScore() {
        localStorage.setItem('hangmanScore', this.score.toString());
    }

    /**
     * Resetea la puntuación a cero
     */
    resetScore() {
        this.score = 0;
        this.scoreDisplay.textContent = this.score;
        localStorage.removeItem('hangmanScore');
    }
}

// Iniciar el juego cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new HangmanGame();
});
