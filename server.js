const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const { performance } = require('perf_hooks');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// CẤU HÌNH LUẬT CHƠI CHÍNH THỨC
// ==========================================
const GAME_CONFIG = Object.freeze({
  TOTAL_QUESTIONS: 10,
  TIME_LIMIT_MS: 20000, // 20 giây = 20.000 ms
  POINTS_CORRECT: 5,
  POINTS_WRONG: 0,
  VALID_OPTIONS: ['A', 'B', 'C', 'D']
});

// ==========================================
// 10 CÂU HỎI VẬN DỤNG - BÀI 9: HÌNH CHIẾU VUÔNG GÓC (CÔNG NGHỆ 10 - KNTT)
// ==========================================
const QUESTIONS = [
  {
    id: 1,
    question: "Theo phương pháp chiếu góc thứ nhất (PPCG1), khi bố trí 3 hình chiếu vuông góc trên bản vẽ kĩ thuật, vị trí đúng của hình chiếu bằng và hình chiếu cạnh so với hình chiếu đứng là gì?",
    options: {
      A: "Hình chiếu bằng ở phía trên, hình chiếu cạnh ở bên trái hình chiếu đứng.",
      B: "Hình chiếu bằng ở phía dưới, hình chiếu cạnh ở bên phải hình chiếu đứng.",
      C: "Hình chiếu bằng ở phía dưới, hình chiếu cạnh ở bên trái hình chiếu đứng.",
      D: "Hình chiếu bằng ở bên phải, hình chiếu cạnh ở phía dưới hình chiếu đứng."
    },
    correct: "B"
  },
  {
    id: 2,
    question: "Một khối hộp chữ nhật có kích thước Dài = 60 mm, Rộng = 40 mm, Cao = 30 mm đặt song song với các mặt phẳng hình chiếu. Hình chiếu cạnh của khối hộp này là hình chữ nhật có kích thước bao nhiêu?",
    options: {
      A: "60 mm × 30 mm",
      B: "60 mm × 40 mm",
      C: "40 mm × 30 mm",
      D: "30 mm × 30 mm"
    },
    correct: "C"
  },
  {
    id: 3,
    question: "Trên bản vẽ 3 hình chiếu vuông góc, để gióng thẳng hàng chính xác giữa hình chiếu đứng và hình chiếu bằng, hai hình chiếu này phải có cùng kích thước nào của vật thể?",
    options: {
      A: "Chiều dài (L).",
      B: "Chiều rộng (W).",
      C: "Chiều cao (H).",
      D: "Cả chiều rộng (W) và chiều cao (H)."
    },
    correct: "A"
  },
  {
    id: 4,
    question: "Một hình trụ đứng có đường kính đáy d = 40 mm và chiều cao h = 70 mm (trục vuông góc với mặt phẳng hình chiếu bằng). Khi vẽ 3 hình chiếu vuông góc, hình chiếu bằng và hình chiếu đứng lần lượt là hình gì?",
    options: {
      A: "Hình chữ nhật (40×70) và hình tròn (đường kính 40).",
      B: "Hình tròn (đường kính 40) và hình chữ nhật (40×70).",
      C: "Cả hai đều là hình tròn đường kính 40 mm.",
      D: "Hình tròn (đường kính 70) và hình chữ nhật (40×70)."
    },
    correct: "B"
  },
  {
    id: 5,
    question: "Khi vẽ hình chiếu vuông góc của một khối lăng trụ đều đáy tam giác cân (đặt đứng, mặt bên phía sau song song với mặt phẳng hình chiếu đứng), nếu có một cạnh khuất ở phía sau vật thể thì trên hình chiếu phải biểu diễn bằng loại nét nào?",
    options: {
      A: "Nét liền đậm.",
      B: "Nét liền mảnh.",
      C: "Nét đứt mảnh.",
      D: "Nét gạch chấm mảnh."
    },
    correct: "C"
  },
  {
    id: 6,
    question: "Một hình nón cụt có đường kính đáy lớn D = 50 mm, đường kính đáy nhỏ d = 24 mm, chiều cao h = 40 mm đặt thẳng đứng trên mặt phẳng hình chiếu bằng. Hình chiếu bằng của khối này thể hiện như thế nào?",
    options: {
      A: "Một hình thang cân đáy lớn 50 mm, đáy nhỏ 24 mm.",
      B: "Một hình tròn duy nhất đường kính 50 mm.",
      C: "Hai đường tròn đồng tâm (đường kính 50 mm và 24 mm) vẽ bằng nét liền đậm.",
      D: "Đường tròn lớn nét liền đậm, đường tròn nhỏ nét đứt mảnh."
    },
    correct: "C"
  },
  {
    id: 7,
    question: "Trên bản vẽ kĩ thuật, một khối chữ L được tạo từ khối hộp chữ nhật cắt khuyết một góc phía trên bên phải. Nếu biết hình chiếu đứng (hình chữ L) và hình chiếu bằng (hình chữ nhật chia 2 phần), kích thước nào trên hình chiếu cạnh được gióng trực tiếp theo phương ngang từ hình chiếu đứng sang?",
    options: {
      A: "Chiều dài tổng thể của vật thể.",
      B: "Chiều rộng của phần bị cắt khuyết.",
      C: "Chiều cao tổng thể và chiều cao bậc cắt khuyết.",
      D: "Độ sâu của rãnh theo chiều rộng."
    },
    correct: "C"
  },
  {
    id: 8,
    question: "Khi chọn hướng chiếu từ trước tới để vẽ hình chiếu đứng cho một chi tiết cơ khí đơn giản, nguyên tắc vận dụng nào giúp bản vẽ rõ ràng và ít nét khuất nhất?",
    options: {
      A: "Chọn hướng chiếu sao cho hình chiếu đứng phản ánh rõ nhất hình dạng đặc trưng của vật thể.",
      B: "Luôn chọn mặt có diện tích nhỏ nhất quay về phía người quan sát.",
      C: "Chọn hướng chiếu ngẫu nhiên miễn là vẽ đủ 3 hình chiếu.",
      D: "Chọn hướng chiếu sao cho hình chiếu đứng có nhiều nét đứt nhất."
    },
    correct: "A"
  },
  {
    id: 9,
    question: "Một tấm thép hình hộp chữ nhật có khoan một lỗ trụ xuyên suốt từ mặt trên xuống mặt dưới (trục lỗ thẳng đứng). Trên hình chiếu đứng, hai đường sinh giới hạn của lỗ khoan xuyên suốt này được vẽ như thế nào?",
    options: {
      A: "Hai đường thẳng song song bằng nét liền đậm.",
      B: "Hai đường thẳng song song bằng nét đứt mảnh, ở giữa có đường trục nét gạch chấm mảnh.",
      C: "Một đường tròn bằng nét liền đậm.",
      D: "Không cần thể hiện trên hình chiếu đứng vì đã thấy trên hình chiếu bằng."
    },
    correct: "B"
  },
  {
    id: 10,
    question: "Một vật thể có hình chiếu đứng là hình tam giác cân, hình chiếu cạnh là hình tam giác cân giống hệt hình chiếu đứng, còn hình chiếu bằng là hình tròn có tâm. Vật thể đó là khối hình học nào?",
    options: {
      A: "Khối chóp đều đáy vuông.",
      B: "Khối lăng trụ tam giác đều.",
      C: "Khối hình nón tròn xoay.",
      D: "Khối hình trụ tròn xoay."
    },
    correct: "C"
  }
];

// ==========================================
// BỘ MÁY QUẢN LÝ TRẠNG THÁI TRÊN RAM
// ==========================================
class GameManager {
  constructor() {
    this.questions = QUESTIONS.slice(0, GAME_CONFIG.TOTAL_QUESTIONS);
    this.resetGame();
  }

  resetGame() {
    if (this.timer) clearTimeout(this.timer);
    this.state = {
      status: 'WAITING',        // WAITING | QUESTION | RESULT | FINAL
      currentQuestionIndex: -1,
      questionStartPerf: 0,
      players: new Map(),       // playerId -> { playerId, name, score, totalCorrectTimeMs, correctCount, connected, socketId }
      currentAnswers: new Map() // playerId -> { answer, responseTimeMs }
    };
    this.timer = null;
  }

  joinPlayer(playerId, name, socketId) {
    if (this.state.players.has(playerId)) {
      const existing = this.state.players.get(playerId);
      existing.connected = true;
      existing.socketId = socketId;
      if (name && name.trim()) existing.name = name.trim().slice(0, 35);
      return existing;
    }

    const newPlayer = {
      playerId,
      name: (name || 'Thí sinh').trim().slice(0, 35),
      score: 0,
      totalCorrectTimeMs: 0,
      correctCount: 0,
      connected: true,
      socketId
    };
    this.state.players.set(playerId, newPlayer);
    return newPlayer;
  }

  markDisconnected(socketId) {
    for (const player of this.state.players.values()) {
      if (player.socketId === socketId) {
        player.connected = false;
        break;
      }
    }
  }

  startNextQuestion(onTimeUpCallback) {
    const nextIndex = this.state.currentQuestionIndex + 1;
    if (nextIndex >= this.questions.length) {
      this.state.status = 'FINAL';
      return null;
    }

    if (this.timer) clearTimeout(this.timer);

    this.state.currentQuestionIndex = nextIndex;
    this.state.status = 'QUESTION';
    this.state.currentAnswers.clear();
    this.state.questionStartPerf = performance.now();

    const q = this.questions[nextIndex];

    this.timer = setTimeout(() => {
      const summary = this.finishCurrentQuestion();
      if (onTimeUpCallback) onTimeUpCallback(summary);
    }, GAME_CONFIG.TIME_LIMIT_MS);

    return {
      questionNumber: nextIndex + 1,
      totalQuestions: this.questions.length,
      timeLimitMs: GAME_CONFIG.TIME_LIMIT_MS,
      question: q.question,
      options: q.options
    };
  }

  submitAnswer(playerId, answer) {
    if (this.state.status !== 'QUESTION') return { accepted: false, reason: 'OUT_OF_PHASE' };
    if (!this.state.players.has(playerId)) return { accepted: false, reason: 'PLAYER_NOT_FOUND' };
    if (!GAME_CONFIG.VALID_OPTIONS.includes(answer)) return { accepted: false, reason: 'INVALID_OPTION' };
    if (this.state.currentAnswers.has(playerId)) return { accepted: false, reason: 'ALREADY_SUBMITTED' };

    const elapsedMs = Math.round(performance.now() - this.state.questionStartPerf);
    if (elapsedMs < 0 || elapsedMs > GAME_CONFIG.TIME_LIMIT_MS) {
      return { accepted: false, reason: 'TIME_EXPIRED' };
    }

    this.state.currentAnswers.set(playerId, { answer, responseTimeMs: elapsedMs });

    return {
      accepted: true,
      responseTimeMs: elapsedMs,
      totalAnswered: this.state.currentAnswers.size
    };
  }

  finishCurrentQuestion() {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }

    this.state.status = 'RESULT';
    const currentQ = this.questions[this.state.currentQuestionIndex];
    const correctOption = currentQ.correct;
    const optionCounts = { A: 0, B: 0, C: 0, D: 0 };
    const playerResults = new Map();

    for (const [playerId, player] of this.state.players.entries()) {
      const submission = this.state.currentAnswers.get(playerId);

      if (submission) {
        optionCounts[submission.answer]++;
        const isCorrect = submission.answer === correctOption;

        if (isCorrect) {
          player.score += GAME_CONFIG.POINTS_CORRECT;
          player.totalCorrectTimeMs += submission.responseTimeMs;
          player.correctCount += 1;
          playerResults.set(playerId, {
            status: 'CORRECT',
            pointsEarned: GAME_CONFIG.POINTS_CORRECT,
            responseTimeMs: submission.responseTimeMs,
            totalScore: player.score,
            totalCorrectTimeMs: player.totalCorrectTimeMs
          });
        } else {
          playerResults.set(playerId, {
            status: 'WRONG',
            pointsEarned: GAME_CONFIG.POINTS_WRONG,
            responseTimeMs: submission.responseTimeMs,
            totalScore: player.score,
            totalCorrectTimeMs: player.totalCorrectTimeMs
          });
        }
      } else {
        playerResults.set(playerId, {
          status: 'SKIPPED',
          pointsEarned: GAME_CONFIG.POINTS_WRONG,
          responseTimeMs: null,
          totalScore: player.score,
          totalCorrectTimeMs: player.totalCorrectTimeMs
        });
      }
    }

    return {
      questionNumber: this.state.currentQuestionIndex + 1,
      totalQuestions: this.questions.length,
      correctOption,
      optionCounts,
      playerResults,
      leaderboard: this.getLeaderboard(),
      isLastQuestion: this.state.currentQuestionIndex === this.questions.length - 1
    };
  }

  // Xếp hạng: Tổng điểm giảm dần -> Tổng thời gian trả lời đúng tăng dần (có đồng hạng)
  getLeaderboard() {
    const list = Array.from(this.state.players.values());

    list.sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.totalCorrectTimeMs - b.totalCorrectTimeMs;
    });

    let currentRank = 1;
    return list.map((player, index) => {
      if (index > 0) {
        const prev = list[index - 1];
        const isTie =
          player.score === prev.score &&
          player.totalCorrectTimeMs === prev.totalCorrectTimeMs;
        if (!isTie) currentRank = index + 1;
      }

      return {
        rank: currentRank,
        playerId: player.playerId,
        name: player.name,
        score: player.score,
        correctCount: player.correctCount,
        totalCorrectTimeMs: player.totalCorrectTimeMs,
        formattedTime: `${(player.totalCorrectTimeMs / 1000).toFixed(3)}s`
      };
    });
  }

  getPlayerList() {
    return Array.from(this.state.players.values()).map((p) => ({
      playerId: p.playerId,
      name: p.name,
      connected: p.connected
    }));
  }
}

const game = new GameManager();

// ==========================================
// LUỒNG SOCKET.IO THỜI GIAN THỰC
// ==========================================
io.on('connection', (socket) => {
  // --- ADMIN / MC ---
  socket.on('admin:join', () => {
    socket.join('admin-room');
    socket.emit('admin:sync', {
      status: game.state.status,
      totalQuestions: game.questions.length,
      players: game.getPlayerList(),
      leaderboard: game.getLeaderboard()
    });
  });

  socket.on('admin:nextQuestion', () => {
    const questionPayload = game.startNextQuestion((summary) => {
      io.to('admin-room').emit('admin:questionEnded', {
        questionNumber: summary.questionNumber,
        totalQuestions: summary.totalQuestions,
        correctOption: summary.correctOption,
        optionCounts: summary.optionCounts,
        leaderboard: summary.leaderboard,
        isLastQuestion: summary.isLastQuestion
      });

      for (const [playerId, result] of summary.playerResults.entries()) {
        const player = game.state.players.get(playerId);
        if (player && player.connected) {
          io.to(player.socketId).emit('player:questionResult', {
            correctOption: summary.correctOption,
            ...result
          });
        }
      }
    });

    if (questionPayload) {
      io.emit('game:newQuestion', questionPayload);
    } else {
      io.emit('game:finalLeaderboard', game.getLeaderboard());
    }
  });

  socket.on('admin:finishGame', () => {
    game.state.status = 'FINAL';
    io.emit('game:finalLeaderboard', game.getLeaderboard());
  });

  socket.on('admin:resetGame', () => {
    game.resetGame();
    io.emit('game:reset');
    io.to('admin-room').emit('admin:sync', {
      status: game.state.status,
      totalQuestions: game.questions.length,
      players: [],
      leaderboard: []
    });
  });

  // --- NGƯỜI CHƠI ---
  socket.on('player:join', ({ playerId, name }) => {
    const player = game.joinPlayer(playerId, name, socket.id);
    socket.emit('player:joined', {
      playerId: player.playerId,
      name: player.name,
      score: player.score,
      status: game.state.status
    });
    io.to('admin-room').emit('admin:playersUpdated', game.getPlayerList());
  });

  socket.on('player:submitAnswer', ({ playerId, answer }) => {
    const ack = game.submitAnswer(playerId, answer);
    socket.emit('player:answerAck', ack);

    if (ack.accepted) {
      io.to('admin-room').emit('admin:answerProgress', {
        answered: ack.totalAnswered,
        totalPlayers: game.state.players.size
      });
    }
  });

  socket.on('disconnect', () => {
    game.markDisconnected(socket.id);
    io.to('admin-room').emit('admin:playersUpdated', game.getPlayerList());
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server chạy tại: http://localhost:${PORT}`);
  console.log(`Trang điều khiển MC: http://localhost:${PORT}/admin.html`);
});
