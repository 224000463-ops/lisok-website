// Lisok Website - JavaScript cơ bản
console.log("Lisok Web loaded!");

// Khi nhấn chọn nhân vật → lưu giới tính vào localStorage
function chooseCharacter(type) {
    localStorage.setItem("character", type);
    window.location.href = "dashboard.html";
}

// Khi vào Dashboard → hiển thị nhân vật đã chọn
window.addEventListener("load", () => {
    const char = localStorage.getItem("character");
    if (char) {
        const message = document.querySelector(".subtitle");
        if (message) {
            message.innerText = `Xin chào, ${char === "boy" ? "bạn nhỏ" : "bạn nhỏ dễ thương"}! Hôm nay học bài gì nào?`;
        }
    }
});

// Hiển thị tin nhắn ngẫu nhiên từ Luna
function lunaMessage() {
    const messages = [
        "Cố lên nhé, bạn làm được mà 💪",
        "Lắng nghe kỹ rồi trả lời nhé 🎧",
        "Luna tin bạn sẽ làm tốt 💖",
        "Học mà vui là học nhanh nhất đó 🌈"
    ];
    const random = messages[Math.floor(Math.random() * messages.length)];
    const bubble = document.querySelector(".bubble");
    if (bubble) bubble.innerText = random;
}

// Cho Luna nói mỗi 10 giây
setInterval(lunaMessage, 10000);
function talkToLuna() {
    const input = document.getElementById("lunaInput").value;
    const reply = document.getElementById("lunaReply");
    if (!input.trim()) return;
    const answers = [
        "Tuyệt vời! Luna thích câu hỏi đó 🌸",
        "Nghe thêm lần nữa để hiểu rõ hơn nhé 🎧",
        "Luna tin bạn đang tiến bộ mỗi ngày 💖",
        "Wow, câu hỏi hay quá! Cùng luyện tiếp nào 💬"
    ];
    reply.innerText = answers[Math.floor(Math.random() * answers.length)];
    document.getElementById("lunaInput").value = "";
}
