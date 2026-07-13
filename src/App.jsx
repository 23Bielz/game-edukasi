import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

// =============================================
// BANK SOAL — KELAS 1–2 SD
// =============================================
const soalBuah = [
  { id: 1, image: "🍎", answer: "Apel", options: ["Apel", "Jeruk", "Tomat", "Ceri"] },
  { id: 2, image: "🍌", answer: "Pisang", options: ["Mangga", "Pisang", "Lemon", "Nanas"] },
  { id: 3, image: "🥑", answer: "Alpukat", options: ["Alpukat", "Melon", "Pir", "Kelapa"] },
  { id: 4, image: "🍇", answer: "Anggur", options: ["Anggur", "Stroberi", "Plum", "Blueberry"] },
  { id: 5, image: "🍓", answer: "Stroberi", options: ["Ceri", "Stroberi", "Apel", "Anggur"] },
  { id: 6, image: "🍉", answer: "Semangka", options: ["Melon", "Semangka", "Pepaya", "Pisang"] },
  { id: 7, image: "🥭", answer: "Mangga", options: ["Pisang", "Jeruk", "Mangga", "Lemon"] },
  { id: 8, image: "🍍", answer: "Nanas", options: ["Nanas", "Pisang", "Jagung", "Mangga"] },
  { id: 9, image: "🥥", answer: "Kelapa", options: ["Alpukat", "Kelapa", "Manggis", "Melon"] },
  { id: 10, image: "🍒", answer: "Ceri", options: ["Apel", "Stroberi", "Ceri", "Anggur"] },
];

const soalHewan = [
  { id: 1, image: "🐔", answer: "Ayam", options: ["Bebek", "Ayam", "Burung", "Kalkun"] },
  { id: 2, image: "🐄", answer: "Sapi", options: ["Kambing", "Sapi", "Kuda", "Kerbau"] },
  { id: 3, image: "🐐", answer: "Kambing", options: ["Kuda", "Keledai", "Sapi", "Kambing"] },
  { id: 4, image: "🐈", answer: "Kucing", options: ["Anjing", "Kelinci", "Kucing", "Tikus"] },
  { id: 5, image: "🐟", answer: "Ikan", options: ["Ikan", "Katak", "Buaya", "Kura-kura"] },
  { id: 6, image: "🦆", answer: "Bebek", options: ["Ayam", "Bebek", "Angsa", "Burung"] },
  { id: 7, image: "🐕", answer: "Anjing", options: ["Anjing", "Kucing", "Serigala", "Rubah"] },
  { id: 8, image: "🐎", answer: "Kuda", options: ["Kambing", "Sapi", "Keledai", "Kuda"] },
  { id: 9, image: "🐇", answer: "Kelinci", options: ["Tikus", "Kelinci", "Kucing", "Marmut"] },
  { id: 10, image: "🐸", answer: "Katak", options: ["Katak", "Ular", "Ikan", "Buaya"] },
];

const generateSoalHitung = () => {
  const soal = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const ans = a + b;
    const options = [ans];
    while (options.length < 4) {
      const fake = ans + Math.floor(Math.random() * 5) - 2;
      if (!options.includes(fake) && fake > 0) options.push(fake);
    }
    soal.push({ id: i + 1, image: `${a} + ${b} = ?`, answer: ans.toString(), options: options.map(String) });
  }
  return soal;
};

const soalSampah = [
  { id: 1, image: "Kulit Pisang", answer: "Organik", options: ["Organik", "Anorganik"] },
  { id: 2, image: "Botol Plastik", answer: "Anorganik", options: ["Organik", "Anorganik"] },
  { id: 3, image: "Sisa Nasi", answer: "Organik", options: ["Organik", "Anorganik"] },
  { id: 4, image: "Kaleng Minuman", answer: "Anorganik", options: ["Organik", "Anorganik"] },
  { id: 5, image: "Kertas Bekas", answer: "Organik", options: ["Organik", "Anorganik"] },
  { id: 6, image: "Kantong Kresek", answer: "Anorganik", options: ["Organik", "Anorganik"] },
  { id: 7, image: "Daun Kering", answer: "Organik", options: ["Organik", "Anorganik"] },
  { id: 8, image: "Kaca Jendela", answer: "Anorganik", options: ["Organik", "Anorganik"] },
  { id: 9, image: "Tulang Ikan", answer: "Organik", options: ["Organik", "Anorganik"] },
  { id: 10, image: "Bungkus Snack", answer: "Anorganik", options: ["Organik", "Anorganik"] },
];

// =============================================
// BANK SOAL — KELAS 5–6 SD (Misi Cerdas Desa)
// =============================================
const soalMisiCerdas = [
  // Matematika (5 soal)
  { id: 1, image: "125 × 8 = ?", answer: "1000", options: ["800", "1000", "1200", "950"], category: "Matematika" },
  { id: 2, image: "3/4 + 1/4 = ?", answer: "1", options: ["1/2", "1", "3/4", "2"], category: "Matematika" },
  { id: 3, image: "Luas persegi panjang 12cm × 5cm = ?", answer: "60 cm²", options: ["60 cm²", "17 cm²", "34 cm²", "120 cm²"], category: "Matematika" },
  { id: 4, image: "1.500 ÷ 25 = ?", answer: "60", options: ["50", "55", "60", "75"], category: "Matematika" },
  { id: 5, image: "Keliling persegi sisi 9 cm = ?", answer: "36 cm", options: ["18 cm", "27 cm", "36 cm", "81 cm"], category: "Matematika" },
  // IPA (5 soal)
  { id: 6, image: "Proses tumbuhan membuat makanan sendiri disebut?", answer: "Fotosintesis", options: ["Respirasi", "Fotosintesis", "Fermentasi", "Transpirasi"], category: "IPA" },
  { id: 7, image: "Planet terbesar di tata surya?", answer: "Jupiter", options: ["Saturnus", "Jupiter", "Uranus", "Neptunus"], category: "IPA" },
  { id: 8, image: "Organ tubuh yang memompa darah?", answer: "Jantung", options: ["Paru-paru", "Hati", "Jantung", "Ginjal"], category: "IPA" },
  { id: 9, image: "Air mendidih pada suhu berapa °C?", answer: "100°C", options: ["50°C", "80°C", "100°C", "120°C"], category: "IPA" },
  { id: 10, image: "Hewan yang mengalami metamorfosis sempurna?", answer: "Kupu-kupu", options: ["Kucing", "Kupu-kupu", "Ayam", "Ikan"], category: "IPA" },
  // Pengetahuan Umum (5 soal)
  { id: 11, image: "Ibu kota Indonesia?", answer: "Jakarta", options: ["Bandung", "Jakarta", "Surabaya", "Nusantara"], category: "Pengetahuan Umum" },
  { id: 12, image: "Hari kemerdekaan Indonesia?", answer: "17 Agustus 1945", options: ["17 Agustus 1945", "1 Juni 1945", "28 Oktober 1928", "20 Mei 1908"], category: "Pengetahuan Umum" },
  { id: 13, image: "Sila pertama Pancasila?", answer: "Ketuhanan Yang Maha Esa", options: ["Persatuan Indonesia", "Ketuhanan Yang Maha Esa", "Keadilan Sosial", "Kemanusiaan"], category: "Pengetahuan Umum" },
  { id: 14, image: "Mata uang Indonesia?", answer: "Rupiah", options: ["Ringgit", "Rupiah", "Dollar", "Baht"], category: "Pengetahuan Umum" },
  { id: 15, image: "Gunung tertinggi di Indonesia?", answer: "Puncak Jaya", options: ["Semeru", "Kerinci", "Puncak Jaya", "Rinjani"], category: "Pengetahuan Umum" },
];

// =============================================
// FUNGSI BANTUAN
// =============================================
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Web Audio API
const playSound = (type) => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'benar') {
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.1);
      gainNode.gain.setValueAtTime(1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'salah') {
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(300, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.2);
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'selesai') {
      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(440, audioCtx.currentTime);
      oscillator.frequency.setValueAtTime(554.37, audioCtx.currentTime + 0.15);
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime + 0.15);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    }
  } catch (e) {
    console.error("Audio API failed", e);
  }
};

// =============================================
// localStorage helpers
// =============================================
const getPlayerName = () => localStorage.getItem("playerName") || "";
const setPlayerName = (name) => localStorage.setItem("playerName", name);

const getSelectedCategory = () => localStorage.getItem("selectedCategory") || "";
const setSelectedCategory = (cat) => localStorage.setItem("selectedCategory", cat);

const getHighScores = () => {
  try {
    return JSON.parse(localStorage.getItem("highScores") || "{}");
  } catch {
    return {};
  }
};

const saveHighScore = (playerName, mode, score) => {
  const scores = getHighScores();
  const key = `${playerName}__${mode}`;
  if (!scores[key] || score > scores[key]) {
    scores[key] = score;
    localStorage.setItem("highScores", JSON.stringify(scores));
  }
};

const getPlayerHighScore = (playerName, category) => {
  const scores = getHighScores();
  let max = 0;
  const modes = category === "kelas56" ? ["misi_cerdas"] : ["buah", "hewan", "hitung", "sampah"];
  for (const mode of modes) {
    const key = `${playerName}__${mode}`;
    if (scores[key] && scores[key] > max) max = scores[key];
  }
  return max;
};

const getEarnedBadgesFromStorage = (playerName) => {
  try {
    return JSON.parse(localStorage.getItem(`badges__${playerName}`) || "[]");
  } catch {
    return [];
  }
};

const saveBadgesToStorage = (playerName, badges) => {
  localStorage.setItem(`badges__${playerName}`, JSON.stringify(badges));
};

// =============================================
// SVG Icons
// =============================================
const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-blue-400">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const PencilIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>
  </svg>
);

const ArrowLeftIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
  </svg>
);

const GridIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

// =============================================
// KOMPONEN UTAMA
// =============================================
export default function App() {
  // Determine initial state
  const savedName = getPlayerName();
  const savedCategory = getSelectedCategory();
  const getInitialState = () => {
    if (!savedName) return "welcome";
    if (!savedCategory) return "selectCategory";
    return "menu";
  };

  const [playerName, setPlayerNameState] = useState(savedName);
  const [nameInput, setNameInput] = useState(savedName);
  const [category, setCategoryState] = useState(savedCategory); // "kelas12" or "kelas56"
  const [gameState, setGameState] = useState(getInitialState);
  const [gameMode, setGameMode] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [feedback, setFeedback] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [showPlus10, setShowPlus10] = useState(false);

  // Prestasi State
  const [earnedBadges, setEarnedBadges] = useState(() => getEarnedBadgesFromStorage(savedName));
  const [maxScore, setMaxScore] = useState(() => getPlayerHighScore(savedName, savedCategory));

  const inputRef = useRef(null);
  const scoreRef = useRef(0);
  const correctRef = useRef(0);

  // Game config based on mode
  const getTimePerQuestion = () => gameMode === "misi_cerdas" ? 20 : 15;
  const getPointsPerAnswer = () => gameMode === "misi_cerdas" ? 10 : 10;

  // =============================================
  // Navigation handlers
  // =============================================
  const handleWelcomeSubmit = () => {
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    setPlayerName(trimmed);
    setPlayerNameState(trimmed);
    setEarnedBadges(getEarnedBadgesFromStorage(trimmed));
    // Go to category selection
    setGameState("selectCategory");
  };

  const handleSelectCategory = (cat) => {
    setCategoryState(cat);
    setSelectedCategory(cat);
    setMaxScore(getPlayerHighScore(playerName, cat));
    setGameState("menu");
  };

  const handleChangeName = () => {
    setNameInput(playerName);
    setGameState("welcome");
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleChangeCategory = () => {
    setGameState("selectCategory");
  };

  const handleBackToHome = () => {
    setGameState("selectCategory");
  };

  // =============================================
  // Game logic
  // =============================================
  const startGame = (mode) => {
    setGameMode(mode);
    let selectedQuestions = [];
    let timePerQ = 15;

    if (mode === "buah") selectedQuestions = shuffleArray(soalBuah).slice(0, 10);
    else if (mode === "hewan") selectedQuestions = shuffleArray(soalHewan).slice(0, 10);
    else if (mode === "hitung") selectedQuestions = generateSoalHitung();
    else if (mode === "sampah") selectedQuestions = shuffleArray(soalSampah).slice(0, 10);
    else if (mode === "misi_cerdas") {
      selectedQuestions = shuffleArray(soalMisiCerdas).slice(0, 15);
      timePerQ = 20;
    }

    const mapped = selectedQuestions.map(q => ({ ...q, options: shuffleArray(q.options) }));

    setQuestions(mapped);
    setCurrentIdx(0);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setTimeLeft(timePerQ);
    setFeedback(null);
    setSelectedOpt(null);
    setOptions(mapped[0].options);
    scoreRef.current = 0;
    correctRef.current = 0;
    setGameState("playing");
  };

  useEffect(() => {
    if (gameState === "playing" && !feedback) {
      if (timeLeft === 0) {
        handleTimeout();
      } else {
        const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
        return () => clearInterval(timer);
      }
    }
  }, [timeLeft, gameState, feedback]);

  const handleTimeout = () => {
    playSound('salah');
    setFeedback({ text: "Waktu Habis!", color: "text-red-500", type: "salah" });
    setWrong((prev) => prev + 1);
    setTimeout(nextQuestion, 1000);
  };

  const handleAnswer = (selected) => {
    if (feedback) return;

    setSelectedOpt(selected);
    const currentQ = questions[currentIdx];

    if (selected === currentQ.answer) {
      playSound('benar');
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, zIndex: 100 });
      scoreRef.current += 10;
      correctRef.current += 1;
      setScore(scoreRef.current);
      setCorrect(correctRef.current);
      setFeedback({ text: "Benar!", color: "text-green-500", type: "benar" });
      setShowPlus10(true);
      setTimeout(() => setShowPlus10(false), 1000);
    } else {
      playSound('salah');
      setWrong((prev) => prev + 1);
      setFeedback({ text: "Salah!", color: "text-red-500", type: "salah" });
    }

    setTimeout(nextQuestion, 1000);
  };

  const nextQuestion = () => {
    const timePerQ = gameMode === "misi_cerdas" ? 20 : 15;

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setTimeLeft(timePerQ);
      setFeedback(null);
      setSelectedOpt(null);
      setOptions(questions[currentIdx + 1].options);
    } else {
      playSound('selesai');

      const finalScore = scoreRef.current;
      const finalCorrect = correctRef.current;
      const percentage = Math.round((finalCorrect / questions.length) * 100) || 0;
      if (finalScore > maxScore) setMaxScore(finalScore);

      saveHighScore(playerName, gameMode, finalScore);

      if (percentage >= 50) {
        let newBadge = "";
        if (gameMode === 'buah') newBadge = "Jago Buah 🍎";
        else if (gameMode === 'hewan') newBadge = "Ahli Hewan 🐄";
        else if (gameMode === 'hitung') newBadge = "Super Cepat ⚡";
        else if (gameMode === 'sampah') newBadge = "Juara Desa ♻️";
        else if (gameMode === 'misi_cerdas') newBadge = "Cendekia Desa 🏅";

        if (newBadge && !earnedBadges.includes(newBadge)) {
          const updated = [...earnedBadges, newBadge];
          setEarnedBadges(updated);
          saveBadgesToStorage(playerName, updated);
        }
      }

      setGameState("end");
    }
  };

  // =============================================
  // Helper: action buttons row for menu pages
  // =============================================
  const ActionButtons = () => (
    <div className="flex flex-wrap items-center gap-2">
      <button onClick={handleChangeName} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 font-bold px-4 py-2 rounded-xl transition-all duration-200 text-sm cursor-pointer">
        <PencilIcon /> Ganti Nama
      </button>
      <button onClick={handleChangeCategory} className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-800 font-bold px-4 py-2 rounded-xl transition-all duration-200 text-sm cursor-pointer">
        <GridIcon /> Pilih Kategori
      </button>
    </div>
  );

  // =============================================
  // HALAMAN: WELCOME SCREEN
  // =============================================
  if (gameState === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-green-300 flex items-center justify-center p-4 font-sans">
        <div className="welcome-card animate-fade-in">
          <div className="flex justify-center mb-6">
            <img src="/logo.png" alt="Logo KKN" className="w-28 h-28 object-contain drop-shadow-lg mix-blend-multiply" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-2 text-center">
            Selamat Datang! 👋
          </h1>
          <p className="text-gray-500 text-base md:text-lg mb-8 text-center font-medium">
            Masukkan nama kamu sebelum bermain
          </p>
          <div className="relative mb-6">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <UserIcon />
            </div>
            <input
              ref={inputRef}
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleWelcomeSubmit()}
              placeholder="Ketik nama kamu..."
              maxLength={30}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-400 focus:ring-4 focus:ring-blue-100 outline-none text-lg font-semibold text-gray-700 placeholder-gray-300 transition-all duration-300 bg-white/80"
              autoFocus
            />
          </div>
          <button
            onClick={handleWelcomeSubmit}
            disabled={!nameInput.trim()}
            className={`w-full py-4 rounded-2xl text-lg font-bold transition-all duration-300 shadow-md ${
              nameInput.trim()
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
            }`}
          >
            Lanjutkan →
          </button>
          <p className="text-center text-xs text-gray-400 mt-6 font-medium">
            KKN UMPO JANGGAN 1 KEL 23
          </p>
        </div>
      </div>
    );
  }

  // =============================================
  // HALAMAN: PILIH KATEGORI KELAS
  // =============================================
  if (gameState === "selectCategory") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-300 to-green-300 flex flex-col items-center justify-center p-4 font-sans">
        <div className="animate-fade-in w-full max-w-3xl">
          {/* Logo + Header */}
          <div className="text-center mb-8">
            <img src="/logo.png" alt="Logo KKN" className="w-24 h-24 object-contain mx-auto mb-4 drop-shadow-lg mix-blend-multiply" />
            <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg mb-2">
              Pilih Kategori Kelas
            </h1>
            <p className="text-blue-50 text-lg font-medium">
              Halo, {playerName} 👋 — Pilih level yang sesuai
            </p>
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Kelas 1-2 SD */}
            <button
              onClick={() => handleSelectCategory("kelas12")}
              className="group cursor-pointer category-card-blue animate-fade-in text-left"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-5xl">📚</div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Kelas 1–2 SD</h2>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-md">Dasar</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Belajar mengenal buah, hewan, berhitung dasar, dan lingkungan.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm font-bold">4 Game</span>
                <span className="bg-blue-500 text-white px-5 py-2 rounded-xl font-bold group-hover:bg-blue-600 transition-colors text-sm">
                  Masuk →
                </span>
              </div>
            </button>

            {/* Kelas 5-6 SD */}
            <button
              onClick={() => handleSelectCategory("kelas56")}
              className="group cursor-pointer category-card-purple animate-fade-in text-left"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-5xl">🎓</div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">Kelas 5–6 SD</h2>
                  <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-0.5 rounded-md">Lanjutan</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Tantangan matematika, IPA, dan pengetahuan umum.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm font-bold">1 Game</span>
                <span className="bg-purple-500 text-white px-5 py-2 rounded-xl font-bold group-hover:bg-purple-600 transition-colors text-sm">
                  Masuk →
                </span>
              </div>
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <button onClick={handleChangeName} className="text-white/70 hover:text-white text-sm font-bold underline underline-offset-4 transition-colors cursor-pointer">
              ← Ganti Nama
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =============================================
  // HALAMAN: MENU KELAS 1–2 SD
  // =============================================
  if (gameState === "menu" && category === "kelas12") {
    const totalBadges = 4;
    const categoryBadges = earnedBadges.filter(b => ["Jago Buah 🍎", "Ahli Hewan 🐄", "Super Cepat ⚡", "Juara Desa ♻️"].includes(b));

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-300 to-green-300 flex flex-col items-center p-4 font-sans animate-fade-in pb-12 overflow-y-auto">
        {/* Header */}
        <div className="text-center mt-8 mb-10 w-full max-w-4xl">
          <div className="flex flex-col justify-center items-center mb-4">
            <img src="/logo.png" alt="Logo" className="w-32 h-32 object-contain animate-bounce mix-blend-multiply mb-4" />
            <div className="flex space-x-2 mb-2">
              <span className="bg-blue-500/20 backdrop-blur-sm border border-blue-300/40 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-sm">
                📚 Kategori Kelas 1–2 SD
              </span>
              <span className="bg-yellow-400 text-yellow-900 text-xs md:text-sm font-black px-3 py-1 rounded-full shadow-sm animate-pulse">
                🆓 Gratis
              </span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-3 drop-shadow-lg tracking-tight">
            PAKET GAME EDUKASI
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 font-bold tracking-wider animate-pulse drop-shadow-sm">
            ✨ Belajar sambil bermain ✨
          </p>
        </div>

        {/* Greeting + Actions */}
        <div className="w-full max-w-4xl mb-6 flex flex-col sm:flex-row items-center justify-between bg-white/80 backdrop-blur-xl rounded-2xl px-6 py-4 shadow-lg border border-white/60 gap-3">
          <div className="text-xl md:text-2xl font-extrabold text-gray-800">
            Halo, {playerName} 👋
          </div>
          <ActionButtons />
        </div>

        {/* Game Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mb-12">
          {/* Card 1 - Buah */}
          <div onClick={() => startGame("buah")} className="group cursor-pointer bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 flex items-start space-x-4 relative overflow-hidden">
            <div className="text-6xl bg-blue-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">🍎</div>
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-gray-800">Tebak Buah</h3>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Mudah</span>
                </div>
                <p className="text-gray-500 text-sm mb-3">Kenali nama-nama buah lokal dan internasional.</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-400 text-sm font-bold">10 Soal</span>
                <span className="bg-blue-500 text-white px-4 py-2 rounded-xl font-bold group-hover:bg-blue-600 transition-colors">Mainkan</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Hewan */}
          <div onClick={() => startGame("hewan")} className="group cursor-pointer bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 flex items-start space-x-4 relative overflow-hidden">
            <div className="text-6xl bg-green-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">🐄</div>
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-gray-800">Tebak Hewan</h3>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Mudah</span>
                </div>
                <p className="text-gray-500 text-sm mb-3">Belajar mengenali hewan ternak dan peliharaan.</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-400 text-sm font-bold">10 Soal</span>
                <span className="bg-green-500 text-white px-4 py-2 rounded-xl font-bold group-hover:bg-green-600 transition-colors">Mainkan</span>
              </div>
            </div>
          </div>

          {/* Card 3 - Hitung */}
          <div onClick={() => startGame("hitung")} className="group cursor-pointer bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 flex items-start space-x-4 relative overflow-hidden">
            <div className="text-4xl font-black text-purple-500 bg-purple-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center w-[96px] h-[96px]">2+3</div>
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-gray-800">Hitung Cepat</h3>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-md">Sedang</span>
                </div>
                <p className="text-gray-500 text-sm mb-3">Uji ketangkasan berhitung penjumlahan dasar.</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-400 text-sm font-bold">10 Soal</span>
                <span className="bg-purple-500 text-white px-4 py-2 rounded-xl font-bold group-hover:bg-purple-600 transition-colors">Mainkan</span>
              </div>
            </div>
          </div>

          {/* Card 4 - Sampah */}
          <div onClick={() => startGame("sampah")} className="group cursor-pointer bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border border-gray-100 flex items-start space-x-4 relative overflow-hidden">
            <div className="text-6xl bg-orange-50 p-4 rounded-2xl group-hover:scale-110 transition-transform duration-300">♻️</div>
            <div className="flex-1 flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-2xl font-bold text-gray-800">Pilah Sampah</h3>
                  <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">Mudah</span>
                </div>
                <p className="text-gray-500 text-sm mb-3">Pahami mana sampah organik dan anorganik.</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-400 text-sm font-bold">10 Soal</span>
                <span className="bg-orange-500 text-white px-4 py-2 rounded-xl font-bold group-hover:bg-orange-600 transition-colors">Mainkan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Prestasi */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white">
            <div className="flex justify-between items-end mb-4 border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-gray-800">Prestasi Hari Ini</h3>
                <p className="text-sm text-gray-500 font-medium">{categoryBadges.length}/{totalBadges} tercapai</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider">Skor Tertinggi</p>
                <div className="text-4xl font-black text-blue-600 leading-none">{maxScore}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryBadges.length === 0 && <span className="text-sm text-gray-400 italic">Belum ada badge. Mainkan game untuk meraihnya!</span>}
              {categoryBadges.map((b, i) => (
                <span key={i} className="bg-gradient-to-r from-yellow-300 to-yellow-500 text-yellow-900 text-sm font-bold px-4 py-2 rounded-full shadow-sm animate-pulse border border-yellow-200">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white flex flex-col justify-around">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="text-gray-500 font-bold text-sm uppercase">Mode Game</span>
              <span className="text-2xl font-black text-gray-800">4</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="text-gray-500 font-bold text-sm uppercase">Total Soal</span>
              <span className="text-2xl font-black text-gray-800">40</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-gray-500 font-bold text-sm uppercase">Poin Maks</span>
              <span className="text-2xl font-black text-gray-800">100</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto text-center w-full max-w-4xl px-4 pt-4 border-t border-white/30">
          <p className="text-sm md:text-base font-extrabold text-blue-900/70 drop-shadow-sm">
            KKN UMPO JANGGAN 1 KEL 23
          </p>
          <p className="text-xs md:text-sm text-blue-900/60 mt-1 font-medium">
            Pemanfaatan Teknologi Digital untuk Edukasi Anak Desa
          </p>
        </div>
      </div>
    );
  }

  // =============================================
  // HALAMAN: MENU KELAS 5–6 SD (Misi Cerdas Desa)
  // =============================================
  if (gameState === "menu" && category === "kelas56") {
    const totalBadges56 = 1;
    const categoryBadges56 = earnedBadges.filter(b => b === "Cendekia Desa 🏅");

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-200 flex flex-col items-center p-4 font-sans animate-fade-in pb-12 overflow-y-auto">
        {/* Header */}
        <div className="text-center mt-8 mb-10 w-full max-w-4xl">
          <div className="flex flex-col justify-center items-center mb-4">
            <img src="/logo.png" alt="Logo" className="w-32 h-32 object-contain animate-bounce mix-blend-multiply mb-4" />
            <div className="flex space-x-2 mb-2">
              <span className="bg-purple-500/20 backdrop-blur-sm border border-purple-300/40 text-white text-xs md:text-sm font-bold px-3 py-1 rounded-full shadow-sm">
                🎓 Kategori Kelas 5–6 SD
              </span>
              <span className="bg-yellow-400 text-yellow-900 text-xs md:text-sm font-black px-3 py-1 rounded-full shadow-sm animate-pulse">
                🆓 Gratis
              </span>
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-3 drop-shadow-lg tracking-tight">
            MISI CERDAS DESA
          </h1>
          <p className="text-xl md:text-2xl text-purple-50 font-bold tracking-wider animate-pulse drop-shadow-sm">
            🧠 Uji kemampuanmu! 🧠
          </p>
        </div>

        {/* Greeting + Actions */}
        <div className="w-full max-w-4xl mb-6 flex flex-col sm:flex-row items-center justify-between bg-white/80 backdrop-blur-xl rounded-2xl px-6 py-4 shadow-lg border border-white/60 gap-3">
          <div className="text-xl md:text-2xl font-extrabold text-gray-800">
            Halo, {playerName} 👋
          </div>
          <ActionButtons />
        </div>

        {/* Main Game Card - Misi Cerdas Desa */}
        <div className="w-full max-w-4xl mb-12">
          <div
            onClick={() => startGame("misi_cerdas")}
            className="group cursor-pointer bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] border border-gray-100 relative overflow-hidden"
          >
            {/* Purple glow accent */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-purple-400 via-indigo-500 to-purple-600"></div>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Icon */}
              <div className="text-7xl bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-3xl group-hover:scale-110 transition-transform duration-300 shadow-inner">
                🧠
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-3xl font-extrabold text-gray-800">Misi Cerdas Desa</h3>
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-md">Sedang</span>
                </div>
                <p className="text-sm text-purple-500 font-bold mb-3">
                  Matematika • IPA • Pengetahuan Umum
                </p>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  Uji kemampuanmu menyelesaikan soal kelas 5–6 SD dengan sistem skor dan gelar Juara Desa.
                </p>
                {/* Stats row */}
                <div className="flex flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-2 bg-purple-50 px-3 py-1.5 rounded-lg">
                    <span className="text-purple-500 text-sm font-black">15</span>
                    <span className="text-purple-400 text-xs font-bold">soal</span>
                  </div>
                  <div className="flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-lg">
                    <span className="text-indigo-500 text-sm font-black">20</span>
                    <span className="text-indigo-400 text-xs font-bold">detik/soal</span>
                  </div>
                  <div className="flex items-center gap-2 bg-pink-50 px-3 py-1.5 rounded-lg">
                    <span className="text-pink-500 text-sm font-black">150</span>
                    <span className="text-pink-400 text-xs font-bold">poin maks</span>
                  </div>
                </div>
                <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-8 py-3 rounded-2xl font-bold group-hover:from-purple-600 group-hover:to-indigo-700 transition-all duration-300 shadow-md group-hover:shadow-xl text-lg">
                  Mainkan →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Panel Prestasi */}
        <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="md:col-span-2 bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white">
            <div className="flex justify-between items-end mb-4 border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-gray-800">Prestasi Misi Cerdas</h3>
                <p className="text-sm text-gray-500 font-medium">{categoryBadges56.length}/{totalBadges56} tercapai</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 font-bold mb-1 uppercase tracking-wider">Skor Tertinggi</p>
                <div className="text-4xl font-black text-purple-600 leading-none">{maxScore}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categoryBadges56.length === 0 && <span className="text-sm text-gray-400 italic">Belum ada badge. Mainkan Misi Cerdas Desa untuk meraihnya!</span>}
              {categoryBadges56.map((b, i) => (
                <span key={i} className="bg-gradient-to-r from-purple-300 to-indigo-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-sm animate-pulse border border-purple-200">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white flex flex-col justify-around">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="text-gray-500 font-bold text-sm uppercase">Mode Game</span>
              <span className="text-2xl font-black text-gray-800">1</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <span className="text-gray-500 font-bold text-sm uppercase">Total Soal</span>
              <span className="text-2xl font-black text-gray-800">15</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-gray-500 font-bold text-sm uppercase">Poin Maks</span>
              <span className="text-2xl font-black text-gray-800">150</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto text-center w-full max-w-4xl px-4 pt-4 border-t border-white/30">
          <p className="text-sm md:text-base font-extrabold text-purple-900/70 drop-shadow-sm">
            KKN UMPO JANGGAN 1 KEL 23
          </p>
          <p className="text-xs md:text-sm text-purple-900/60 mt-1 font-medium">
            Pemanfaatan Teknologi Digital untuk Edukasi Anak Desa
          </p>
        </div>
      </div>
    );
  }

  // =============================================
  // HALAMAN: HASIL AKHIR (SERTIFIKAT MINI)
  // =============================================
  if (gameState === "end") {
    const percentage = Math.round((correct / questions.length) * 100) || 0;

    let stars = "😄 Tetap Semangat!";
    if (percentage >= 90) stars = "⭐⭐⭐";
    else if (percentage >= 70) stars = "⭐⭐";
    else if (percentage >= 50) stars = "⭐";

    let badge = "";
    if (gameMode === 'buah') badge = "Jago Buah 🍎";
    else if (gameMode === 'hewan') badge = "Ahli Hewan 🐄";
    else if (gameMode === 'hitung') badge = "Super Cepat ⚡";
    else if (gameMode === 'sampah') badge = "Juara Desa ♻️";
    else if (gameMode === 'misi_cerdas') badge = "Cendekia Desa 🏅";

    const modeLabel = gameMode === 'buah' ? 'Tebak Buah'
      : gameMode === 'hewan' ? 'Tebak Hewan'
      : gameMode === 'hitung' ? 'Hitung Cepat'
      : gameMode === 'sampah' ? 'Pilah Sampah'
      : 'Misi Cerdas Desa';

    const isMisiCerdas = gameMode === 'misi_cerdas';
    const certBorderColor = isMisiCerdas ? "border-purple-300" : "border-yellow-300";
    const certAccentGradient = isMisiCerdas
      ? "bg-gradient-to-r from-purple-300 via-indigo-400 to-purple-300"
      : "bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300";
    const certTitleColor = isMisiCerdas ? "text-purple-600" : "text-blue-600";
    const bgGradient = isMisiCerdas
      ? "bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-200"
      : "bg-gradient-to-br from-blue-300 to-green-300";

    return (
      <div className={`min-h-screen ${bgGradient} flex items-center justify-center p-4 font-sans animate-fade-in`}>
        <div className={`bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center transform transition-all duration-500 hover:scale-105 border-8 ${certBorderColor} relative overflow-hidden`}>

          <div className={`absolute top-0 left-0 w-full h-6 ${certAccentGradient}`}></div>

          <div className="mt-8 mb-2">
            <div className={`inline-block ${isMisiCerdas ? 'bg-purple-50 border-purple-200' : 'bg-yellow-50 border-yellow-200'} border-2 rounded-full px-6 py-1 mb-4`}>
              <span className={`${isMisiCerdas ? 'text-purple-600' : 'text-yellow-600'} font-black text-xs tracking-[0.3em] uppercase`}>🏆 Sertifikat Mini 🏆</span>
            </div>
          </div>

          <p className="text-gray-400 font-bold text-sm mb-1 uppercase tracking-wider">Diberikan kepada</p>
          <h2 className="text-3xl md:text-4xl font-black text-gray-800 mb-2 drop-shadow-sm">
            {playerName}
          </h2>
          <p className="text-gray-400 font-medium text-sm mb-4">atas keberhasilannya menyelesaikan</p>

          <h3 className={`text-2xl font-extrabold ${certTitleColor} mb-1 drop-shadow-sm`}>
            {isMisiCerdas ? "Misi Cerdas Desa" : "Game Edukasi Desa"}
          </h3>
          <p className={`text-sm ${isMisiCerdas ? 'text-purple-400' : 'text-blue-400'} font-bold mb-6`}>Mode: {modeLabel}</p>

          <div className={`${isMisiCerdas ? 'bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200' : 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'} rounded-2xl p-6 mb-6 border-2`}>
            <div className="text-sm font-bold text-gray-500 mb-1 uppercase tracking-wider">Dengan Nilai</div>
            <div className={`text-6xl font-black ${isMisiCerdas ? 'text-purple-500' : 'text-yellow-500'} mb-3 drop-shadow-md`}>{score}</div>
            <div className="text-4xl mb-4">{stars}</div>
            {percentage >= 50 && (
              <div className={`inline-block bg-white px-6 py-2 rounded-full border-2 ${isMisiCerdas ? 'border-purple-400 text-purple-600' : 'border-yellow-400 text-yellow-600'} font-bold shadow-sm text-base`}>
                Badge: {badge}
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-green-50 rounded-xl p-3">
              <div className="text-2xl font-black text-green-500">{correct}</div>
              <div className="text-xs font-bold text-green-600">Benar</div>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <div className="text-2xl font-black text-red-500">{wrong}</div>
              <div className="text-xs font-bold text-red-600">Salah</div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3">
              <div className="text-2xl font-black text-blue-500">{percentage}%</div>
              <div className="text-xs font-bold text-blue-600">Akurasi</div>
            </div>
          </div>

          <div className={`absolute bottom-0 left-0 w-full h-2 ${certAccentGradient}`}></div>

          <div className="flex flex-col space-y-3 mb-4">
            <button
              onClick={() => startGame(gameMode)}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-2xl text-xl transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
            >
              Main Lagi
            </button>
            <button
              onClick={() => setGameState("menu")}
              className="w-full bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold py-4 px-8 rounded-2xl text-xl transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-1"
            >
              Kembali ke Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =============================================
  // HALAMAN: PERMAINAN (GAMEPLAY)
  // =============================================
  const isMisiCerdas = gameMode === "misi_cerdas";
  const timePerQ = isMisiCerdas ? 20 : 15;
  const bgPlay = isMisiCerdas
    ? "bg-gradient-to-br from-indigo-400 via-purple-300 to-pink-200"
    : "bg-gradient-to-br from-blue-300 to-green-300";
  const timerBarColor = isMisiCerdas
    ? "bg-gradient-to-r from-purple-400 to-indigo-500"
    : "bg-gradient-to-r from-blue-400 to-indigo-500";

  const getModeLabel = () => {
    if (gameMode === 'hitung') return 'Matematika';
    if (gameMode === 'sampah') return 'Pilah Sampah';
    if (gameMode === 'misi_cerdas') {
      const cat = questions[currentIdx]?.category;
      return cat || 'Misi Cerdas';
    }
    return 'Tebak Gambar';
  };

  return (
    <div className={`min-h-screen ${bgPlay} flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden animate-fade-in`}>

      {showPlus10 && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 text-8xl font-black text-green-500 animate-float-up drop-shadow-2xl pointer-events-none">
          +10
        </div>
      )}

      {/* Header Info */}
      <div className="w-full max-w-md flex justify-between items-center mb-6 bg-white/40 backdrop-blur-xl rounded-full px-6 py-3 shadow-lg border border-white/60">
        <div className="text-base font-extrabold text-blue-900 tracking-wide">
          Soal {currentIdx + 1} <span className="text-blue-700/60 font-semibold text-sm">/ {questions.length}</span>
        </div>
        <div className="text-lg font-black text-blue-700 drop-shadow-sm flex items-center gap-2">
          <span className="text-yellow-400 text-2xl drop-shadow-md">⭐</span> {score}
        </div>
      </div>

      {/* Game Card */}
      <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl p-8 max-w-md w-full text-center relative overflow-hidden transition-all duration-300 border border-white">

        {/* Timer bar */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-200/50">
          <div
            className={`h-full transition-all duration-1000 ease-linear rounded-r-full ${
              timeLeft <= 5 ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]" : timerBarColor
            }`}
            style={{ width: `${(timeLeft / timePerQ) * 100}%` }}
          ></div>
        </div>

        <div className="mt-4 flex justify-between items-center mb-6">
          <span className={`text-xs font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full ${
            isMisiCerdas ? 'text-purple-400 bg-purple-50' : 'text-indigo-400 bg-indigo-50'
          }`}>
            {getModeLabel()}
          </span>
          <div
            className={`flex items-center justify-center w-12 h-12 rounded-full font-black text-lg shadow-inner transition-colors duration-300 border-4 border-white ${
              timeLeft <= 5 ? "bg-red-500 text-white animate-pulse shadow-red-500/50" : isMisiCerdas ? "bg-purple-100 text-purple-600" : "bg-indigo-100 text-indigo-600"
            }`}
          >
            {timeLeft}
          </div>
        </div>

        {/* Question display */}
        <div className="relative inline-block mb-8">
          <div className={`absolute inset-0 ${isMisiCerdas ? 'bg-purple-400/20' : 'bg-blue-400/20'} blur-3xl rounded-full scale-150 animate-pulse`}></div>
          <div className={`${
            isMisiCerdas
              ? 'text-xl md:text-2xl font-bold text-gray-700 leading-relaxed'
              : gameMode === 'hitung'
                ? 'text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-600 to-purple-600'
                : gameMode === 'sampah'
                  ? 'text-6xl font-black text-orange-600'
                  : 'text-8xl'
          } relative z-10 filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.15)] transform transition-transform hover:scale-110 hover:rotate-3 duration-300 cursor-default ${isMisiCerdas ? 'min-h-[8rem] flex items-center justify-center px-4' : 'h-32 flex items-center justify-center'}`}>
            {questions[currentIdx]?.image}
          </div>
        </div>

        {/* Feedback */}
        <div className="h-10 mb-6 flex items-center justify-center">
          {feedback ? (
            <div className={`text-2xl font-black ${feedback.color} animate-bounce drop-shadow-sm bg-white/50 px-6 py-2 rounded-full border border-white`}>
              {feedback.text}
            </div>
          ) : (
            <div className="text-base font-bold text-gray-500 tracking-wide">Pilih jawaban yang tepat!</div>
          )}
        </div>

        {/* Answer options */}
        <div className={`grid gap-4 ${options.length === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
          {options.map((opt, idx) => {
            let baseClass = "font-black py-4 px-4 rounded-2xl transition-all duration-150 focus:outline-none disabled:cursor-default text-lg flex items-center justify-center border-b-[6px]";
            let btnClass = isMisiCerdas
              ? "bg-white text-purple-700 border-purple-200 hover:bg-purple-50 hover:border-purple-300 hover:text-purple-800 shadow-sm"
              : "bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-800 shadow-sm";

            if (feedback) {
              if (opt === selectedOpt) {
                if (feedback.type === 'benar') btnClass = "bg-green-500 text-white border-green-700 scale-105 shadow-xl shadow-green-500/30";
                else btnClass = "bg-red-500 text-white border-red-700 animate-shake shadow-xl shadow-red-500/30";
              } else if (opt === questions[currentIdx].answer) {
                btnClass = "bg-green-100 text-green-700 border-green-300 scale-105";
              } else {
                btnClass = "bg-gray-100 text-gray-300 border-gray-200 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(opt)}
                disabled={feedback !== null}
                className={`${baseClass} ${btnClass} ${!feedback ? 'active:translate-y-[4px] active:border-b-[2px] hover:scale-[1.02]' : ''} ${isMisiCerdas ? 'text-base' : ''}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
