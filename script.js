const routineData = [
    {
        id: "chest_triceps",
        dayTag: "가슴 & 삼두 공략 날 🦍",
        color: "#ef4444",
        missions: [
            "체스트 프레스 머신 (12회씩 3세트)",
            "덤벨 벤치 프레스 (12회씩 3세트)",
            "케이블 크로스 오버 (15회씩 3세트)",
            "케이블 푸시 다운 (12회씩 3세트)",
            "덤벨 라잉 트라이셉스 익스텐션 (12회씩 3세트)",
            "인클라인 덤벨 프레스 (12회씩 3세트)"
        ]
    },
    {
        id: "back_biceps",
        dayTag: "등 & 이두 공략 날 🦅",
        color: "#10b981",
        missions: [
            "랫 풀 다운 머신 (12회씩 3세트)",
            "시티드 로우 머신 (12회씩 3세트)",
            "원 암 덤벨 로우 (부위별 12회씩 3세트)",
            "바벨 로우 (12회씩 3세트)",
            "덤벨 바이셉스 컬 (12회씩 3세트)",
            "해머 컬 (전완 및 이두 외측 12회씩 3세트)"
        ]
    },
    {
        id: "shoulders",
        dayTag: "어깨 파괴 날 (델토이드) 🛡️",
        color: "#f59e0b",
        missions: [
            "숄더 프레스 머신 (12회씩 3세트)",
            "사이드 레터럴 레이즈 (측면 집중 20회씩 4세트)",
            "덤벨 숄더 프레스 (12회씩 3세트)",
            "리어 델트 후면 머신 (15회씩 3세트)",
            "프론트 덤벨 레이즈 (전면 12회씩 3세트)",
            "바벨 슈러그 (승모근 타겟 12회씩 3세트)"
        ]
    },
    {
        id: "legs",
        dayTag: "하체 지옥 날 (레그 데이) 🦵",
        color: "#8b5cf6",
        missions: [
            "레그 프레스 머신 (12회씩 4세트)",
            "레그 익스텐션 머신 (앞허벅지 12회씩 3세트)",
            "레그 컬 머신 (뒷허벅지 12회씩 3세트)",
            "맨몸 또는 고블릿 스쿼트 (천천히 15회씩 3세트)",
            "덤벨 런지 (다리당 10회씩 3세트)",
            "맨몸 카프 레이즈 (종아리 집중 20회씩 3세트)"
        ]
    }
];

const cardioMissions = [
    "🏃‍♂️ 마무리 유산소: 러닝머신(트레드밀) 속도 6.0으로 15분간 가볍게 타기",
    "🧗‍♂️ 마무리 유산소: 천국의 계단(스텝밀) 레벨 5로 10분간 오르기",
    "🚴‍♂️ 마무리 유산소: 실내 사이클 저항을 높여 15분간 속도 유지하며 타기"
];

const dayIndicator = document.getElementById('day-indicator');
const missionText = document.getElementById('mission-text');
const nextBtn = document.getElementById('next-btn');
const completeBtn = document.getElementById('complete-btn');
const countNumber = document.getElementById('count-number');
const progressBarFill = document.getElementById('progress-bar-fill');
const progressText = document.getElementById('progress-text');
const badgeText = document.getElementById('badge-text');

let totalMissions = 0;
const targetMissions = 6;
let selectedRoutine = null;
let currentMissionIndex = 0;
let isCardioPhase = false;

function 부위선택(index) {
    selectedRoutine = routineData[index];
    currentMissionIndex = 0;
    totalMissions = 0;
    isCardioPhase = false;

    countNumber.textContent = totalMissions;
    progressBarFill.style.width = "0%";
    progressText.textContent = `0 / ${targetMissions} 종목`;

    badgeText.textContent = "헬린이 탈출 시급 🐣";
    badgeText.style.color = "#ccff00";
    badgeText.style.backgroundColor = "rgba(204, 255, 0, 0.07)";

    completeBtn.textContent = "현재 종목 완료 ✔️";

    dayIndicator.textContent = selectedRoutine.dayTag;
    dayIndicator.style.backgroundColor = selectedRoutine.color;
    dayIndicator.style.color = "#ffffff";

    const buttons = document.querySelectorAll('.routine-selector .selector-btn');
    buttons.forEach((btn, idx) => {
        if (idx === index) btn.classList.add('active');
        else btn.classList.remove('active');
    });

    nextBtn.disabled = false;
    completeBtn.disabled = false;

    화면운동갱신();
}

function 화면운동갱신() {
    if (!selectedRoutine) return;
    const 현재운동 = selectedRoutine.missions[currentMissionIndex];
    missionText.textContent = `▶ 현재 종목: ${현재운동}`;
}

nextBtn.addEventListener('click', () => {
    if (isCardioPhase) return;
    if (!selectedRoutine) return;

    currentMissionIndex = (currentMissionIndex + 1) % selectedRoutine.missions.length;
    화면운동갱신();

    missionText.style.opacity = 0.5;
    setTimeout(() => { missionText.style.opacity = 1; }, 60);
});

completeBtn.addEventListener('click', () => {
    if (!selectedRoutine) return;

    if (isCardioPhase) {
        missionText.textContent = "🏅 마무리 유산소 퀘스트까지 완벽 돌파! 오늘 계획한 모든 운동을 정복했습니다. 고생하셨습니다!";
        completeBtn.disabled = true;
        nextBtn.disabled = true;

        badgeText.textContent = "진정한 헬창 💀";
        badgeText.style.color = "#090d16";
        badgeText.style.backgroundColor = "#ccff00";
        return;
    }

    totalMissions++;
    countNumber.textContent = totalMissions;

    const progressPercent = Math.min((totalMissions / targetMissions) * 100, 100);
    progressBarFill.style.width = `${progressPercent}%`;
    progressText.textContent = `${Math.min(totalMissions, targetMissions)} / ${targetMissions} 종목`;

    if (totalMissions >= 6) {
        badgeText.textContent = "근손실 방지 완료 💪";
        badgeText.style.color = "#38bdf8";
        badgeText.style.backgroundColor = "rgba(56, 189, 248, 0.1)";
    } else if (totalMissions >= 3) {
        badgeText.textContent = "중량 가보자고 🔥";
        badgeText.style.color = "#f59e0b";
        badgeText.style.backgroundColor = "rgba(245, 158, 11, 0.1)";
    }

    if (totalMissions >= targetMissions) {
        if (selectedRoutine.id === "legs") {
            missionText.textContent = "🎉 하체 6종목 완전 정복! 오늘 배정된 고강도 하체 루틴을 완수했습니다. 안전한 근성장을 위해 얼른 단백질을 섭취하고 휴식하세요!";
            completeBtn.disabled = true;
            nextBtn.disabled = true;

            badgeText.textContent = "진정한 헬창 💀";
            badgeText.style.color = "#090d16";
            badgeText.style.backgroundColor = "#ccff00";
        } else {
            isCardioPhase = true;
            const randomCardio = cardioMissions[Math.floor(Math.random() * cardioMissions.length)];
            missionText.textContent = `🎉 근력 운동 6종목 클리어! 체지방 연소를 위한 고정 마무리 유산소 퀘스트가 활성화되었습니다.\n\n${randomCardio}`;

            completeBtn.textContent = "유산소 완료 및 오운완! 🏁";
            nextBtn.disabled = true;
        }
    } else {
        missionText.textContent = `🥳 1개 종목 완료! 지치지 말고 다음 종목 퀘스트로 넘어가 볼까요?`;

        currentMissionIndex = (currentMissionIndex + 1) % selectedRoutine.missions.length;
        setTimeout(() => {
            화면운동갱신();
        }, 1200);
    }
});
