/* ===== SONIDO Y VOZ =====
 * Los sonidos se crean con código (Web Audio), sin archivos de audio.
 * La voz usa la síntesis de voz del navegador. */
let ac, mg, mi, kn = 0;

const snd = {
    on: true,
    init() {
        if (ac || !(window.AudioContext || window.webkitAudioContext)) {
            return;
        }
        ac = new (window.AudioContext || window.webkitAudioContext)();
        mg = ac.createGain();
        mg.gain.value = .6;
        mg.connect(ac.destination);
    },
    t(f, d, ty = 'sine', v = .2, s = 0, f2) {
        if (!ac || !this.on) {
            return;
        }
        const o = ac.createOscillator(), g = ac.createGain(), n = ac.currentTime + s;
        o.type = ty;
        o.frequency.setValueAtTime(f, n);
        if (f2) {
            o.frequency.exponentialRampToValueAtTime(f2, n + d);
        }
        g.gain.setValueAtTime(v, n);
        g.gain.exponentialRampToValueAtTime(.001, n + d);
        o.connect(g);
        g.connect(mg);
        o.start(n);
        o.stop(n + d);
    },
    noise(d, fq, v) {
        if (!ac || !this.on) {
            return;
        }
        const n = ac.sampleRate * d, b = ac.createBuffer(1, n, ac.sampleRate), a = b.getChannelData(0);
        for (let i = 0; i < n; i++) {
            a[i] = (Math.random() * 2 - 1) * (1 - i / n);
        }
        const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        s.buffer = b;
        f.type = 'bandpass';
        f.frequency.value = fq;
        g.gain.value = v;
        s.connect(f);
        f.connect(g);
        g.connect(mg);
        s.start();
    },
    tick() {
        this.t(660, .08, 'triangle', .08);
    },
    clk(p) {
        this.t(1200 + p * 900, .07, 'sine', .05 + .12 * p, 0, 600);
    },
    pop() {
        this.t(320, .14, 'triangle', .2, 0, 120);
    },
    toc() {
        this.t(190, .18, 'sine', .4, 0, 80);
    },
    whoosh() {
        this.noise(.3, 900, .15);
    },
    jump() {
        this.t(300, .18, 'square', .05, 0, 700);
    },
    ok() {
        this.t(660, .1, 'triangle', .14);
        this.t(880, .16, 'triangle', .14, .09);
    },
    mal() {
        this.t(220, .35, 'sawtooth', .08, 0, 90);
    },
    bean() {
        this.t(520, .06, 'sine', .2, 0, 250);
    },
    win() {
        [523, 659, 784, 1047].forEach((f, i) => this.t(f, .28, 'triangle', .15, i * .12));
    },
    whir(s) {
        if (!ac || !this.on) {
            return;
        }
        if (!this.w) {
            const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter();
            o.type = 'sawtooth';
            f.type = 'lowpass';
            f.frequency.value = 700;
            g.gain.value = .05;
            o.connect(f);
            f.connect(g);
            g.connect(mg);
            o.start();
            this.w = o;
        }
        this.w.frequency.value = 70 + Math.max(s, 0) * 200;
        clearTimeout(this.wt);
        this.wt = setTimeout(() => {
            this.w.stop();
            this.w = null;
        }, 150);
    },
    say(t) {
        if (!this.on || this.voz === false || !window.speechSynthesis) {
            return;
        }
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(t);
        u.lang = 'es-MX';
        u.rate = .9;
        u.pitch = 1.15;
        const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('es'));
        if (v) {
            u.voice = v;
        }
        speechSynthesis.speak(u);
    },
    music() {
        const N = [262, 294, 330, 392, 440, 523, 392, 330];
        clearInterval(mi);
        mi = setInterval(() => {
            if (this.on && this.mus !== false && ac) {
                this.t(N[kn++ % 8] * (kn % 16 < 8 ? 1 : .75), 1.8, 'sine', .03);
            }
        }, 750);
    }
};

/** Vibración suave en equipos que la soportan */
function activarVibracion() {
    ['ok', 'mal', 'win', 'toc', 'pop'].forEach(nombre => {
        const original = snd[nombre];
        snd[nombre] = function (...args) {
            if (navigator.vibrate && this.on) {
                navigator.vibrate(nombre == 'win' ? [40, 30, 60] : nombre == 'mal' ? 80 : 15);
            }
            return original.apply(this, args);
        };
    });
}

function iniciarAudio() {
    // los navegadores solo dejan sonar el audio después del primer clic
    addEventListener('pointerdown', () => {
        snd.init();
        if (ac && ac.state == 'suspended') {
            ac.resume();
        }
        if (!snd.m) {
            snd.m = 1;
            snd.music();
        }
    }, true);
    $('#snd').onclick = () => {
        snd.on = !snd.on;
        $('#snd').textContent = snd.on ? '🔊' : '🔇';
        if (!snd.on && window.speechSynthesis) {
            speechSynthesis.cancel();
        }
    };
    snd.mus = !!S.set.mus;
    snd.voz = !!S.set.voz;
    activarVibracion();
}
