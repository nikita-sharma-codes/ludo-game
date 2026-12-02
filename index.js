
 
        class LudoGame {
            constructor() {
                this.currentPlayer = 0;
                this.diceValue = 0;
                this.gameState = 'waiting'; // waiting, rolled, moving
                this.players = ['red', 'blue', 'yellow', 'green'];
                this.playerColors = ['#dc3545', '#007bff', '#ffc107', '#28a745'];
                this.pieces = [];
                this.board = [];
                this.safeCells = [1, 9, 14, 22, 27, 35, 40, 48];
                this.startCells = [1, 14, 27, 40];
                this.homeCells = 

    {
                    0: [51, 52, 53, 54, 55, 56], // Red home column
                    1: [57, 58, 59, 60, 61, 62], // Blue home column  
                    2: [63, 64, 65, 66, 67, 68], // Yellow home column
                    3: [69, 70, 71, 72, 73, 74]  // Green home column
                };
                
                this.initializeBoard();
                this.initializePieces();
                this.updateUI();
            }

            initializeBoard() {
                const board = document.getElementById('gameBoard');
                board.innerHTML = '';
                
                // Create 15x15 grid
                for (let i = 0; i < 225; i++) {
                    const cell = document.createElement('div');
                    cell.className = 'cell';
                    cell.id = `cell-${i}`;
                    
                    const row = Math.floor(i / 15);
                    const col = i % 15;
                    
                    // Home areas (corners)
                    if ((row < 6 && col < 6) || (row < 6 && col > 8) || 
                        (row > 8 && col < 6) || (row > 8 && col > 8)) {
                        cell.className += ' home-area';
                        if (row < 6 && col < 6) cell.className += ' red-home';
                        else if (row < 6 && col > 8) cell.className += ' blue-home';
                        else if (row > 8 && col < 6) cell.className += ' green-home';
                        else cell.className += ' yellow-home';
                    }
                    // Path cells
                    else if ((row === 6 && (col < 6 || col > 8)) || 
                             (row === 8 && (col < 6 || col > 8)) ||
                             (col === 6 && (row < 6 || row > 8)) ||
                             (col === 8 && (row < 6 || row > 8))) {
                        cell.className += ' path-cell';
                        
                        // Mark safe cells
                        if ((row === 6 && col === 1) || (row === 1 && col === 8) ||
                            (row === 6 && col === 13) || (row === 13 && col === 8) ||
                            (row === 8 && col === 13) || (row === 13 && col === 6) ||
                            (row === 8 && col === 1) || (row === 1 && col === 6)) {
                            cell.className += ' safe-cell';
                        }
                        
                        // Mark start cells
                        if ((row === 6 && col === 1) || (row === 1 && col === 8) ||
                            (row === 6 && col === 13) || (row === 8 && col === 13)) {
                            cell.className += ' start-cell';
                        }
                    }
                    // Home columns
                    else if ((row === 7 && col >= 1 && col <= 5) ||
                             (col === 7 && row >= 1 && row <= 5) ||
                             (row === 7 && col >= 9 && col <= 13) ||
                             (col === 7 && row >= 9 && row <= 13)) {
                        cell.className += ' home-column';
                        if (row === 7 && col >= 1 && col <= 5) cell.className += ' red-column';
                        else if (col === 7 && row >= 1 && row <= 5) cell.className += ' blue-column';
                        else if (row === 7 && col >= 9 && col <= 13) cell.className += ' yellow-column';
                        else cell.className += ' green-column';
                    }
                    
                    board.appendChild(cell);
                }
            }

            initializePieces() {
                this.pieces = [];
                const homePositions = [
                    [16, 17, 31, 32],   // Red home positions
                    [26, 27, 41, 42],   // Blue home positions  
                    [182, 183, 197, 198], // Yellow home positions
                    [192, 193, 207, 208]  // Green home positions
                ];

                for (let player = 0; player < 4; player++) {
                    this.pieces[player] = [];
                    for (let piece = 0; piece < 4; piece++) {
                        const pieceElement = document.createElement('div');
                        pieceElement.className = `piece ${this.players[player]}-piece`;
                        pieceElement.id = `piece-${player}-${piece}`;
                        pieceElement.textContent = piece + 1;
                        pieceElement.onclick = () => this.movePiece(player, piece);
                        
                        const homePos = homePositions[player][piece];
                        const cell = document.getElementById(`cell-${homePos}`);
                        cell.appendChild(pieceElement);
                        
                        this.pieces[player][piece] = {
                            position: -1, // -1 means in home
                            element: pieceElement,
                            finished: false
                        };
                    }
                }
            }

            rollDice() {
                if (this.gameState !== 'waiting') return;
                
                const dice = document.getElementById('dice');
                const rollBtn = document.getElementById('rollBtn');
                
                dice.className = 'dice rolling';
                rollBtn.disabled = true;
                
                setTimeout(() => {
                    this.diceValue = Math.floor(Math.random() * 6) + 1;
                    dice.textContent = this.diceValue;
                    dice.className = 'dice';
                    
                    this.gameState = 'rolled';
                    this.highlightMovablePieces();
                    
                    // Auto next turn if no moves available
                    this.noMoveTimer = setTimeout(() => {
                        if (!this.hasMovablePieces()) {
                            this.nextTurn();
                        }
                    }, 1000);
                }, 500);
            }

            highlightMovablePieces() {
                // Remove previous highlights
                document.querySelectorAll('.piece').forEach(piece => {
                    piece.classList.remove('selectable');
                });

                const player = this.currentPlayer;
                for (let i = 0; i < 4; i++) {
                    const piece = this.pieces[player][i];
                    if (this.canMovePiece(player, i)) {
                        piece.element.classList.add('selectable');
                    }
                }
            }

            canMovePiece(player, pieceIndex) {
                const piece = this.pieces[player][pieceIndex];
                
                // Can't move finished pieces
                if (piece.finished) return false;
                
                // Can move out of home with 6
                if (piece.position === -1 && this.diceValue === 6) return true;
                
                // Can move pieces on board
                if (piece.position >= 0) {
                    const newPos = piece.position + this.diceValue;
                    // Check if move is valid (not exceeding finish line)
                    if (newPos <= 57) return true;
                }
                
                return false;
            }

            hasMovablePieces() {
                for (let i = 0; i < 4; i++) {
                    if (this.canMovePiece(this.currentPlayer, i)) {
                        return true;
                    }
                }
                return false;
            }

            movePiece(player, pieceIndex) {
                if (this.gameState !== 'rolled' || player !== this.currentPlayer) return;

                const piece = this.pieces[player][pieceIndex];
                if (!this.canMovePiece(player, pieceIndex)) return;
                if (this.noMoveTimer) {
                    clearTimeout(this.noMoveTimer);
                    this.noMoveTimer = null;
                }

                if (piece.position === -1) {
                    piece.position = 0;
                } else {
                    piece.position += this.diceValue;
                }

                if (piece.position === 57) {
                    piece.finished = true;
                }

                this.placePiece(player, pieceIndex);
                this.captureOpponents(player, pieceIndex);
                this.updateUI();

                const rolledSix = this.diceValue === 6;
                const rolledCapture = this.lastMoveCaptured;
                this.lastMoveCaptured = false;

                if (this.pieces[player].every(item => item.finished)) {
                    this.showWinner(player);
                    return;
                }

                this.gameState = 'moving';
                setTimeout(() => {
                    if (rolledSix || rolledCapture) {
                        this.gameState = 'waiting';
                        document.getElementById('rollBtn').disabled = false;
                        document.getElementById('dice').textContent = '🎲';
                        this.highlightMovablePieces();
                    } else {
                        this.nextTurn();
                    }
                }, 300);
            }

            getTrack() {
                return [
                    [6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [5, 6], [4, 6], [3, 6],
                    [2, 6], [1, 6], [0, 6], [0, 7], [0, 8], [1, 8],
                    [2, 8], [3, 8], [4, 8], [5, 8], [6, 9], [6, 10], [6, 11], [6, 12],
                    [6, 13], [6, 14], [7, 14], [8, 14], [8, 13], [8, 12], [8, 11], [8, 10],
                    [8, 9], [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8], [14, 7],
                    [14, 6], [13, 6], [12, 6], [11, 6], [10, 6], [9, 6], [8, 5], [8, 4],
                    [8, 3], [8, 2], [8, 1], [8, 0], [7, 0], [6, 0]
                ];
            }

            getHomeLanePosition(player, step) {
                if (player === 0) return [7, 1 + step]; // Red
                if (player === 1) return [1 + step, 7]; // Blue
                if (player === 2) return [7, 13 - step]; // Yellow
                return [13 - step, 7]; // Green
            }

            getBoardCell(player, position) {
                const startOffsets = [0, 13, 26, 39];
                if (position < 52) {
                    const trackIndex = (startOffsets[player] + position) % 52;
                    const [row, col] = this.getTrack()[trackIndex];
                    return document.getElementById(`cell-${row * 15 + col}`);
                }

                if (position >= 52 && position < 57) {
                    const [row, col] = this.getHomeLanePosition(player, position - 52);
                    return document.getElementById(`cell-${row * 15 + col}`);
                }
                return null;
            }

            placePiece(player, pieceIndex) {
                const piece = this.pieces[player][pieceIndex];
                let cell;

                if (piece.position === -1) {
                    const homePositions = [
                        [16, 17, 31, 32],
                        [26, 27, 41, 42],
                        [182, 183, 197, 198],
                        [192, 193, 207, 208]
                    ];
                    cell = document.getElementById(`cell-${homePositions[player][pieceIndex]}`);
                } else if (piece.finished) {
                    // Finished pieces gather in the center of the board.
                    cell = document.getElementById('cell-112');
                } else {
                    cell = this.getBoardCell(player, piece.position);
                }

                if (cell) cell.appendChild(piece.element);
            }

            captureOpponents(player, pieceIndex) {
                this.lastMoveCaptured = false;
                const piece = this.pieces[player][pieceIndex];
                if (piece.position < 0 || piece.position >= 52 || piece.finished) return;

                const startOffsets = [0, 13, 26, 39];
                const globalIndex = (startOffsets[player] + piece.position) % 52;
                const safeIndices = [0, 8, 13, 21, 26, 34, 39, 47];
                if (safeIndices.includes(globalIndex)) return;

                for (let opponent = 0; opponent < 4; opponent++) {
                    if (opponent === player) continue;
                    for (let i = 0; i < 4; i++) {
                        const opponentPiece = this.pieces[opponent][i];
                        if (opponentPiece.position < 0 || opponentPiece.position >= 52 || opponentPiece.finished) continue;

                        const opponentGlobal = (startOffsets[opponent] + opponentPiece.position) % 52;
                        if (opponentGlobal === globalIndex) {
                            opponentPiece.position = -1;
                            this.placePiece(opponent, i);
                            this.lastMoveCaptured = true;
                        }
                    }
                }
            }

            nextTurn() {
                this.currentPlayer = (this.currentPlayer + 1) % 4;
                this.diceValue = 0;
                this.gameState = 'waiting';
                document.getElementById('dice').textContent = '🎲';
                document.getElementById('rollBtn').disabled = false;
                this.highlightMovablePieces();
                this.updateUI();
            }

            updateUI() {
                const names = ['Red', 'Blue', 'Yellow', 'Green'];
                document.getElementById('currentPlayer').textContent =
                    `${names[this.currentPlayer]} Player's Turn`;

                for (let player = 0; player < 4; player++) {
                    let atHome = 0;
                    let finished = 0;
                    for (const piece of this.pieces[player]) {
                        if (piece.position === -1) atHome++;
                        if (piece.finished) finished++;
                    }

                    const name = this.players[player];
                    document.getElementById(`${name}Home`).textContent = atHome;
                    document.getElementById(`${name}Finished`).textContent = finished;
                    document.getElementById(`player${player}Info`).classList.toggle(
                        'active',
                        player === this.currentPlayer
                    );
                }

                document.querySelectorAll('.piece').forEach(piece => {
                    if (!piece.classList.contains('selectable')) {
                        piece.style.opacity = '1';
                    }
                });
            }

            showWinner(player) {
                this.gameState = 'finished';
                document.getElementById('winnerText').textContent =
                    `🎉 ${this.players[player].charAt(0).toUpperCase() + this.players[player].slice(1)} Player Wins! 🎉`;
                document.getElementById('winnerMessage').classList.add('show');
                document.getElementById('rollBtn').disabled = true;
            }
        }

        let ludoGame;

        window.onload = () => {
            ludoGame = new LudoGame();
        };

        function rollDice() {
            if (ludoGame) ludoGame.rollDice();
        }

        function newGame() {
            window.location.reload();
        }
   