// --- 1. SETUP CANVAS UNTUK ANIMASI HATI ---
const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');
let hearts = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Heart {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 100;
        this.size = Math.random() * 15 + 10;
        this.speed = Math.random() * 3 + 2;
        this.opacity = 1;
    }
    draw() {
        ctx.fillStyle = `rgba(255, 64, 129, ${this.opacity})`;
        ctx.font = `${this.size}px serif`;
        ctx.fillText('❤️', this.x, this.y);
    }
    update() {
        this.y -= this.speed;
        if (this.y < -20) {
            this.y = canvas.height + 20;
            this.x = Math.random() * canvas.width;
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    requestAnimationFrame(animate);
}

function hujanHati() {
    if (hearts.length === 0) { // Mencegah duplikasi animasi jika diklik berkali-kali
        for (let i = 0; i < 50; i++) {
            hearts.push(new Heart());
        }
        animate();
    }
}

// --- 2. LOGIKA LOGIN ---
function login() {
    const name = document.getElementById('username').value;
    if (name) {
        document.getElementById('login-box').style.display = 'none';
        document.getElementById('question-box').style.display = 'block';
        document.getElementById('greeting').innerText = "Halo " + name + "!";
    } else {
        alert("Isi namanya dulu dong!");
    }
}

// --- 3. LOGIKA TOMBOL "TIDAK" (LARI) ---
const btnTidak = document.getElementById('btn-tidak');

function pindahkanTombol() {
    // Menghitung posisi acak dalam layar
    const x = Math.random() * (window.innerWidth - btnTidak.offsetWidth - 20);
    const y = Math.random() * (window.innerHeight - btnTidak.offsetHeight - 20);

    btnTidak.style.position = 'fixed';
    btnTidak.style.left = x + 'px';
    btnTidak.style.top = y + 'px';
}

// Event untuk Laptop (Kursor mendekat)
btnTidak.addEventListener('mouseover', pindahkanTombol);

// Event untuk HP (Sentuhan jari)
btnTidak.addEventListener('touchstart', function(e) {
    e.preventDefault(); 
    pindahkanTombol();
});

// --- 4. LOGIKA TOMBOL "SANGAT SAYANG" ---
function answer() {
    hujanHati(); // Memanggil animasi hati
    const greeting = document.getElementById('greeting').innerText;
    
    // Menampilkan pesan setelah sedikit delay agar animasi terlihat dulu
    setTimeout(() => {
        alert("Yeay! Aku juga sangat sayang sama " + greeting.replace("Halo ", "") + "! ❤️");
        
        // OPSIONAL: Kirim WhatsApp otomatis (buka komentar di bawah jika ingin digunakan)
        // window.location.href = "https://wa.me/628123456789?text=Aku%20Sayang%20Kamu%20Juga!";
    }, 500);
}