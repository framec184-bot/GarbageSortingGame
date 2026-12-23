
// เลือกหน้าจอ
const menuScreen = document.getElementById("menuScreen");
const howScreen = document.getElementById("howScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

// ปุ่มต่าง ๆ
const startBtn = document.getElementById("startBtn");
const playBtn = document.getElementById("playBtn");
const restartBtn = document.getElementById("restartBtn");

// ข้อมูลเกม
let score = 0;
let timeLeft = 60;
let currentIndex = 0;
let timer;
let locked = false;

// รายการขยะ

const trashItems = [
    // ♻️ ขยะรีไซเคิล
    { name: "ขวดพลาสติก", emoji: "🧴", type: "recycle" },
    { name: "กระดาษหนังสือพิมพ์", emoji: "📰", type: "recycle" },
    { name: "กระป๋องน้ำอัดลม", emoji: "🥫", type: "recycle" },
    { name: "ขวดแก้ว", emoji: "🍾", type: "recycle" },
    { name: "กล่องกระดาษ", emoji: "📦", type: "recycle" },
    { name: "ขวดน้ำใส", emoji: "💧", type: "recycle" },
    { name: "สมุดเก่า", emoji: "📓", type: "recycle" },
    { name: "กระป๋องอะลูมิเนียม", emoji: "🥤", type: "recycle" },

    // 🟢 ขยะเปียก
    { name: "เปลือกกล้วย", emoji: "🍌", type: "wet" },
    { name: "เศษอาหาร", emoji: "🍚", type: "wet" },
    { name: "เปลือกไข่", emoji: "🥚", type: "wet" },
    { name: "เศษผัก", emoji: "🥬", type: "wet" },
    { name: "เปลือกส้ม", emoji: "🍊", type: "wet" },
    { name: "กากกาแฟ", emoji: "☕", type: "wet" },
    { name: "เศษผลไม้", emoji: "🍎", type: "wet" },

    // 🟡 ขยะทั่วไป
    { name: "ถุงขนม", emoji: "🍬", type: "general" },
    { name: "กล่องโฟมเปื้อนอาหาร", emoji: "🥡", type: "general" },
    { name: "ใบไม้แห้ง", emoji: "🍂", type: "general" },
    { name: "ซองบะหมี่", emoji: "🍜", type: "general" },
    { name: "ทิชชู่ใช้แล้ว", emoji: "🧻", type: "general" },
    { name: "หลอดพลาสติก", emoji: "🥤", type: "general" },
    { name: "ถุงพลาสติกเปื้อน", emoji: "🛍️", type: "general" },
    { name: "เศษผ้า", emoji: "🧦", type: "general" },

    // 🔴 ขยะอันตราย
    { name: "ถ่านไฟฉาย", emoji: "🔋", type: "hazard" },
    { name: "หน้ากากอนามัยใช้แล้ว", emoji: "😷", type: "hazard" },
    { name: "หลอดไฟ", emoji: "💡", type: "hazard" },
    { name: "แบตเตอรี่", emoji: "🔋", type: "hazard" },
    { name: "กระป๋องสเปรย์", emoji: "🧯", type: "hazard" },
    { name: "ขวดยาฆ่าแมลง", emoji: "🧪", type: "hazard" },
    { name: "ขวดยาหมดอายุ", emoji: "💊", type: "hazard" },
    { name: "น้ำยาทำความสะอาด", emoji: "🧴", type: "hazard" },
    { name: "ถ่านกระดุม", emoji: "🔘", type: "hazard" }
];


function shuffleTrashItems() {
    for (let i = trashItems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [trashItems[i], trashItems[j]] =
        [trashItems[j], trashItems[i]];
    }
}

// เปลี่ยนหน้า
function showScreen(screen) {
    document.querySelectorAll(".screen").forEach(item => {
        item.classList.add("hidden");
    });

    screen.classList.remove("hidden");
}

// เริ่มจากหน้าเมนู
showScreen(menuScreen);

// ปุ่มเริ่มเกม
startBtn.addEventListener("click", function() {
    showScreen(howScreen);
});

// เริ่มเล่น
playBtn.addEventListener("click", startGame);

// เล่นใหม่
restartBtn.addEventListener("click", startGame);

// เริ่มระบบเกม
function startGame() {
    clearInterval(timer);

    score = 0;
    timeLeft = 60;
    currentIndex = 0;

    document.getElementById("score").textContent = score;
    document.getElementById("time").textContent = timeLeft;
    document.getElementById("message").textContent = "";

  showScreen(gameScreen);

// สุ่มลำดับขยะทุกครั้งที่เริ่มเกม
shuffleTrashItems();

showTrash();

    timer = setInterval(function() {
        timeLeft--;

        document.getElementById("time").textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// แสดงขยะ
function showTrash() {
    const area = document.getElementById("trashArea");

    area.innerHTML = "";

    if (currentIndex >= trashItems.length) {
        endGame();
        return;
    }

    locked = false;
    const item = trashItems[currentIndex];

    const trash = document.createElement("div");

    trash.className = "trash";
    trash.draggable = true;
    trash.dataset.type = item.type;

    trash.innerHTML = `
        ${item.emoji}
        <br>
        ${item.name}
    `;

    trash.addEventListener("dragstart", function(event) {
        event.dataTransfer.setData("text/plain", item.type);
    });

    area.appendChild(trash);
}

// ระบบถังขยะ
document.querySelectorAll(".bin").forEach(bin => {

    bin.addEventListener("dragover", function(event) {
        event.preventDefault();
        bin.classList.add("over");
    });

    bin.addEventListener("dragleave", function() {
        bin.classList.remove("over");
    });

    bin.addEventListener("drop", function(event) {
        event.preventDefault();
        bin.classList.remove("over");

        if (gameScreen.classList.contains("hidden")) return;

        const selectedType = event.dataTransfer.getData("text/plain");

        checkAnswer(selectedType, bin.dataset.type);
    });

});

// ตรวจสอบคำตอบ
function checkAnswer(trashType, binType) {

    if (locked) return;
    const message = document.getElementById("message");

    if (trashType === binType) {

        locked = true;
        score += 10;

        document.getElementById("score").textContent = score;

        message.textContent = "✅ ถูกต้อง! ได้รับ 10 คะแนน";
        message.style.color = "green";

        currentIndex++;

        setTimeout(showTrash, 700);

    } else {

        message.textContent = "❌ ยังไม่ถูก ลองใหม่อีกครั้ง!";
        message.style.color = "red";
    }
}

// จบเกม
function endGame() {

    clearInterval(timer);

    document.getElementById("finalScore").textContent = score;

    showScreen(resultScreen);
}
