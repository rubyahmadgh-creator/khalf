let level = 0;

/* المراحل */
const levels = [
    /* المرحلة 1 – البداية */
    {
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/say%20back.mp3",
        image: "",
        fariedStyle: "center"
    },
    /* المرحلة 2 – الولد خلف الحائط */
    {
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/edrak-mkan/main/faried%20speek.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20woll.mp3",
        image: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20woll.png",
        fariedStyle: "top-right-small"
    },
    /* المرحلة 3 – القطة خلف الوردة */
    {
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/cat%20back%20flower.mp3",
        image: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/cat%20back%20flower.png",
        fariedStyle: "top-right-small"
    },
    /* المرحلة 4 – الولد خلف الشجرة */
    {
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20tree.mp3",
        image: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20tree.png",
        fariedStyle: "top-right-small"
    },
    /* المرحلة 5 – الولد خلف الكرسي */
    {
        faried: "https://raw.githubusercontent.com/rubyahmadgh-creator/charecter-faried/main/fareed%20speek%202.mp4",
        voice: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20chair.mp3",
        image: "https://raw.githubusercontent.com/rubyahmadgh-creator/back/main/boy%20back%20chir.png",
        fariedStyle: "top-right-small"
    }
];

/* مرحلة التصفيق الأخيرة */
const reward = {
    video: "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/fareed%20clab.mp4",
    audio: "https://raw.githubusercontent.com/rubyahmadgh-creator/naqes/main/clab.mp3"
};

/* بدء اللعبة */
function startGame() {
    level = 0;
    showScreen("gameScreen");
    playLevel();
}

/* تشغيل المرحلة */
function playLevel() {
    if (level >= levels.length) {
        showReward();
        return;
    }

    const current = levels[level];
    const fariedVideo = document.getElementById("fariedVideo");
    const voiceAudio = document.getElementById("voiceAudio");
    const mainImage = document.getElementById("mainImage");

    // تعيين الفيديو
    fariedVideo.src = current.faried;
    fariedVideo.style.width = current.fariedStyle.includes("small") ? "20%" : "25%";

    if (current.fariedStyle === "top-right" || current.fariedStyle.includes("small")) {
        fariedVideo.style.top = "20px";
        fariedVideo.style.right = "20px";
        fariedVideo.style.left = "";
        fariedVideo.style.bottom = "";
        fariedVideo.style.transform = "";
    } else {
        fariedVideo.style.top = "50%";
        fariedVideo.style.left = "50%";
        fariedVideo.style.transform = "translate(-50%, -50%)";
    }

    // تعيين الصورة
    if (current.image) {
        mainImage.src = current.image;
        mainImage.style.display = "block";
    } else {
        mainImage.style.display = "none";
    }

    // تشغيل الصوت
    voiceAudio.src = current.voice;
    voiceAudio.play();

    // الانتقال تلقائيا بعد انتهاء الصوت + 2 ثواني
    voiceAudio.onended = () => {
        setTimeout(() => {
            level++;
            playLevel();
        }, 2000);
    };
}

/* عرض مرحلة التصفيق */
function showReward() {
    showScreen("endScreen");
    const rewardVideo = document.getElementById("rewardVideo");
    const rewardAudio = document.getElementById("rewardAudio");

    rewardVideo.src = reward.video;
    rewardAudio.src = reward.audio;

    rewardVideo.play();
    rewardAudio.play();
}

/* التحكم بالشاشات */
function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

/* زر الخروج */
function exitGame() {
    window.location.reload();
}
