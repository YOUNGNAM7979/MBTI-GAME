const questions = [
  {
    axis: "EI",
    prompt: "중요한 결정을 앞두고 생각을 정리해야 할 때, 당신에게 더 자연스러운 방식은 무엇인가요?",
    left: "혼자 자료와 감정을 충분히 정리한 뒤, 필요한 사람에게 선별해서 공유한다.",
    right: "믿을 만한 사람들과 대화하며 관점을 넓히고, 말하는 과정에서 판단을 다듬는다."
  },
  {
    axis: "SN",
    prompt: "처음 맡는 프로젝트를 이해할 때, 당신이 먼저 확인하려는 정보는 어느 쪽에 가깝나요?",
    left: "현재 조건, 요구사항, 리스크, 성공 기준처럼 검증 가능한 구체 정보.",
    right: "이 일이 향하는 큰 방향, 숨은 패턴, 확장 가능성, 장기적 의미."
  },
  {
    axis: "TF",
    prompt: "팀 안에서 의견이 갈릴 때, 당신이 가장 먼저 세우려는 기준은 무엇인가요?",
    left: "논리적 타당성, 일관된 원칙, 비용과 효과의 균형.",
    right: "사람들이 받아들일 수 있는 방식, 관계의 신뢰, 감정적 납득."
  },
  {
    axis: "JP",
    prompt: "일정과 변수가 많은 한 주를 앞두면, 마음이 안정되는 조건은 무엇인가요?",
    left: "우선순위와 마감, 처리 순서를 미리 정해 예측 가능한 흐름을 만든다.",
    right: "핵심 목표만 잡아두고, 생기는 변수에 맞춰 가장 좋은 선택을 찾는다."
  },
  {
    axis: "EI",
    prompt: "회의에서 갑작스러운 질문을 받았을 때, 당신의 반응은 보통 어디에 가까운가요?",
    left: "즉답보다 잠시 생각할 시간이 있을 때 더 정확하고 깊은 답을 낸다.",
    right: "일단 말로 풀어가며 반응을 확인하고, 대화 속에서 답을 구체화한다."
  },
  {
    axis: "SN",
    prompt: "복잡한 설명을 들을 때, 무엇이 있어야 '이해했다'는 느낌이 드나요?",
    left: "실제 사례, 수치, 절차, 눈으로 확인 가능한 근거가 연결될 때.",
    right: "핵심 원리, 맥락, 상징적 의미, 서로 다른 개념 사이의 연결이 보일 때."
  },
  {
    axis: "TF",
    prompt: "가까운 사람이 고민을 털어놓을 때, 당신이 본능적으로 먼저 제공하는 도움은 무엇인가요?",
    left: "상황을 분석해 원인, 선택지, 현실적인 해결 순서를 같이 정리한다.",
    right: "상대의 감정을 충분히 알아주고, 혼자가 아니라는 안정감을 먼저 준다."
  },
  {
    axis: "JP",
    prompt: "마감이 있는 작업에서 당신의 집중력이 가장 잘 발휘되는 흐름은 무엇인가요?",
    left: "초반에 큰 틀과 체크포인트를 세워두고, 진행률을 꾸준히 관리할 때.",
    right: "여러 가능성을 끝까지 열어두다가, 막판 몰입으로 완성도를 끌어올릴 때."
  },
  {
    axis: "EI",
    prompt: "낯선 사람들과 협업을 시작할 때, 당신이 관계를 맺는 방식은 어느 쪽인가요?",
    left: "먼저 관찰하며 역할과 분위기를 파악하고, 신뢰가 생기면 깊게 연결된다.",
    right: "초반부터 말을 걸고 흐름을 만들며, 상호작용 속에서 관계를 빠르게 연다."
  },
  {
    axis: "SN",
    prompt: "문제를 해결하고 난 뒤 가장 만족스러운 순간은 언제인가요?",
    left: "현실에서 바로 작동하는 방법을 찾아 안정성과 효율이 좋아졌을 때.",
    right: "기존의 전제를 새롭게 해석해 더 큰 가능성이나 다른 길을 발견했을 때."
  },
  {
    axis: "TF",
    prompt: "당신이 스스로에게 '잘했다'고 느끼는 순간은 어느 쪽에 더 가깝나요?",
    left: "감정에 휩쓸리지 않고 공정한 기준으로 정확한 결론을 냈을 때.",
    right: "누군가의 마음을 놓치지 않고, 상황을 더 따뜻하게 풀어냈을 때."
  },
  {
    axis: "JP",
    prompt: "예상과 다른 일이 생겼을 때, 당신이 더 편하게 느끼는 대응 방식은 무엇인가요?",
    left: "변경된 조건을 빠르게 정리하고 새 계획을 세워 다시 통제감을 회복한다.",
    right: "예상 밖의 흐름을 받아들이고, 그 안에서 더 흥미로운 선택지를 탐색한다."
  }
];

const typeProfiles = {
  INTJ: ["전략가", "멀리 보고 구조를 설계하는 사람입니다. 감정보다 방향과 원리를 먼저 붙잡고, 혼란 속에서도 핵심 시스템을 찾는 힘이 큽니다.", "당신의 통찰은 대개 정확하지만, 사람들이 그 속도까지 따라온다고 가정하면 외로워질 수 있습니다.", "오늘은 완벽한 설계보다 한 사람에게 이해되는 설명을 우선해보세요.", "큰 계획 하나를 작은 실험 하나로 낮춰 실행하세요. 증거가 쌓이면 확신도 부드러워집니다."],
  INTP: ["탐구자", "복잡한 개념을 분해하고 다시 조립하는 데 강합니다. 답보다 좋은 질문을 오래 붙들 수 있는 지적 체력이 있습니다.", "당신은 가능성을 너무 많이 볼 수 있어서, 선택하지 않는 방식으로 자신을 보호할 때가 있습니다.", "생각이 충분히 익기 전이라도 임시 결론을 하나 세워보세요.", "관심 주제 하나를 30분 안에 설명하는 짧은 글로 만들어보세요."],
  ENTJ: ["지휘관", "목표를 향해 사람과 자원을 정렬하는 능력이 뛰어납니다. 비효율을 빠르게 발견하고 판을 키우는 감각이 있습니다.", "추진력은 선물이지만, 모두가 같은 속도로 결심하지는 않습니다.", "오늘은 설득보다 질문을 먼저 쓰세요. 상대의 우려가 전략의 빈틈을 메울 수 있습니다.", "다음 목표에 '사람들이 안심할 장치'를 하나 포함해보세요."],
  ENTP: ["발명가", "아이디어와 가능성의 연결을 즐깁니다. 낯선 관점으로 판을 흔들고, 새로운 선택지를 만들어내는 힘이 큽니다.", "새로움이 강점이지만, 마무리가 약하면 사람들은 가능성보다 피로를 기억합니다.", "오늘은 가장 재밌는 아이디어가 아니라 끝낼 수 있는 아이디어를 고르세요.", "아이디어 목록에서 하나만 골라 결과물의 형태와 마감 시간을 정해보세요."],
  INFJ: ["통찰가", "사람과 상황의 이면을 깊게 읽습니다. 의미 있는 방향을 찾고, 조용하지만 오래가는 변화를 만들고 싶어합니다.", "당신은 타인의 미묘한 신호를 잘 읽지만, 그만큼 혼자 책임을 떠안을 수 있습니다.", "오늘은 이해하는 것과 감당하는 것을 구분해보세요.", "마음에 걸리는 관계 하나에 대해 '내 몫'과 '상대 몫'을 나눠 적어보세요."],
  INFP: ["이상가", "내면의 가치와 진정성을 중요하게 여깁니다. 말과 행동이 마음의 기준과 어긋날 때 쉽게 지치지만, 맞아떨어질 때 큰 힘을 냅니다.", "당신의 섬세함은 약점이 아니라 방향 감각입니다. 다만 현실의 속도와 연결될 때 더 강해집니다.", "오늘은 마음에 맞는 완벽한 순간을 기다리기보다 작은 진심을 행동으로 옮기세요.", "좋아하는 가치 하나를 오늘의 구체적 행동 하나로 바꿔보세요."],
  ENFJ: ["조율가", "사람들의 가능성을 보고 관계의 흐름을 살리는 데 강합니다. 함께 성장하는 장면에서 에너지가 커집니다.", "타인을 잘 북돋우는 사람일수록 자기 욕구를 뒤로 미루기 쉽습니다.", "오늘은 누군가를 챙기기 전에 나에게 필요한 도움을 먼저 물어보세요.", "이번 주에 맡지 않아도 되는 감정노동 하나를 내려놓아보세요."],
  ENFP: ["활동가", "사람, 아이디어, 가능성 사이를 활발하게 오갑니다. 분위기를 살리고 의미 있는 변화를 상상하는 힘이 큽니다.", "당신의 열정은 전염성이 있지만, 너무 많은 문을 열면 어느 방에도 오래 머물기 어렵습니다.", "오늘은 설레는 선택지 세 개 중 하나에만 깊이를 주세요.", "새로운 시작 대신 진행 중인 일 하나를 끝내는 기쁨을 경험해보세요."],
  ISTJ: ["관리자", "책임감과 정확성이 강합니다. 해야 할 일을 안정적으로 완수하며, 신뢰가 필요한 자리에서 빛납니다.", "당신은 기준을 잘 지키지만, 기준이 너무 단단하면 변화가 모두 위협처럼 느껴질 수 있습니다.", "오늘은 원칙 하나를 지키되 방식은 조금 유연하게 열어두세요.", "반복 업무 하나를 개선할 작은 자동화나 체크리스트로 바꿔보세요."],
  ISFJ: ["보호자", "세심하게 기억하고 조용히 챙기는 힘이 있습니다. 사람들에게 안정감을 주며, 꾸준함으로 관계와 일을 지탱합니다.", "배려가 습관이 되면 자신의 피로를 늦게 알아차릴 수 있습니다.", "오늘은 친절함을 유지하되, 무리한 부탁에는 답을 늦춰도 됩니다.", "이번 주에 나를 회복시키는 시간을 일정표에 먼저 넣어보세요."],
  ESTJ: ["실행가", "현실적인 판단과 운영 능력이 뛰어납니다. 흐트러진 상황을 정리하고 결과가 나게 만드는 힘이 있습니다.", "빠른 판단은 장점이지만, 때로는 사람들의 맥락이 숫자보다 늦게 보일 수 있습니다.", "오늘은 결론을 말하기 전에 상대가 중요하게 여기는 기준을 확인하세요.", "규칙 하나를 점검해보세요. 통제를 위한 것인지, 성과를 돕는 것인지가 보일 겁니다."],
  ESFJ: ["협력가", "사람들의 필요를 빨리 알아차리고 분위기를 따뜻하게 정돈합니다. 공동체 안에서 책임감 있게 움직입니다.", "모두가 편안한 상태를 만들려다 보면 내 불편함을 사소하게 취급할 수 있습니다.", "오늘은 좋은 사람이 되려는 노력보다 솔직한 사람이 되는 연습을 해보세요.", "싫지만 참고 있는 일 하나에 작은 경계를 세워보세요."],
  ISTP: ["장인", "상황을 빠르게 파악하고 실제로 작동하는 해법을 찾습니다. 말보다 손과 판단으로 문제를 해결하는 편입니다.", "독립성은 큰 장점이지만, 설명을 생략하면 주변은 거리를 오해할 수 있습니다.", "오늘은 결과뿐 아니라 판단 과정을 한 문장만 공유해보세요.", "요즘 불편했던 도구, 습관, 동선을 하나 고쳐보세요. 당신은 개선에서 에너지를 얻습니다."],
  ISFP: ["감각가", "현재의 감각과 진심에 민감합니다. 조용하지만 분명한 취향과 가치로 자기만의 아름다움을 만들어갑니다.", "평화를 지키려 침묵하다 보면 원하는 삶과 조금씩 멀어질 수 있습니다.", "오늘은 싫은 것 하나를 부드럽지만 분명하게 표현해보세요.", "나를 닮은 공간, 음악, 루틴 하나를 의식적으로 선택해보세요."],
  ESTP: ["승부사", "현장에서 빠르게 움직이고 기회를 잡는 힘이 있습니다. 위험을 감지하면서도 행동으로 돌파구를 만듭니다.", "순간 대응 능력이 강할수록 장기적 대가를 가볍게 볼 수 있습니다.", "오늘은 즉흥적인 선택 하나에 10분의 사전 계산을 붙여보세요.", "재미와 성과가 함께 있는 도전 하나를 고르되, 손실 한계를 먼저 정하세요."],
  ESFP: ["엔터테이너", "사람들과 현재의 즐거움을 살리는 재능이 있습니다. 감각적이고 생동감 있게 분위기를 움직입니다.", "밝음이 익숙한 사람은 힘든 순간에도 괜찮은 척하기 쉽습니다.", "오늘은 분위기를 띄우기보다 내 상태를 정확히 말해보세요.", "즐거운 약속 하나와 회복 시간을 한 세트로 계획해보세요."]
};

const answerWeights = [
  { prefix: "A에 매우 가까움", value: -2, side: "left", tone: "strong" },
  { prefix: "A에 조금 가까움", value: -1, side: "left", tone: "soft" },
  { prefix: "B에 조금 가까움", value: 1, side: "right", tone: "soft" },
  { prefix: "B에 매우 가까움", value: 2, side: "right", tone: "strong" }
];

const state = {
  index: 0,
  scores: { EI: 0, SN: 0, TF: 0, JP: 0 }
};

const stepText = document.querySelector("#stepText");
const progressBar = document.querySelector("#progressBar");
const questionCard = document.querySelector("#questionCard");
const resultCard = document.querySelector("#resultCard");
const dimension = document.querySelector("#dimension");
const questionText = document.querySelector("#questionText");
const answerList = document.querySelector("#answerList");
const restartBtn = document.querySelector("#restartBtn");

function renderQuestion() {
  const question = questions[state.index];
  stepText.textContent = `${state.index + 1} / ${questions.length}`;
  progressBar.style.width = `${(state.index / questions.length) * 100}%`;
  dimension.textContent = `${question.axis[0]} / ${question.axis[1]}`;
  questionText.textContent = question.prompt;
  answerList.innerHTML = "";

  answerWeights.forEach((answer, index) => {
    const base = answer.side === "left" ? question.left : question.right;
    const label = answer.tone === "strong"
      ? base
      : `상황에 따라 달라질 수 있지만, 굳이 고르면 ${base}`;
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.innerHTML = `<strong>${index + 1}</strong><span><em>${answer.prefix}</em>${label}</span>`;
    button.addEventListener("click", () => choose(answer.value));
    answerList.appendChild(button);
  });
}

function choose(value) {
  const question = questions[state.index];
  state.scores[question.axis] += value;
  state.index += 1;

  if (state.index >= questions.length) {
    showResult();
    return;
  }

  renderQuestion();
}

function showResult() {
  const type = [
    state.scores.EI <= 0 ? "I" : "E",
    state.scores.SN <= 0 ? "S" : "N",
    state.scores.TF <= 0 ? "T" : "F",
    state.scores.JP <= 0 ? "J" : "P"
  ].join("");

  const [name, description, insight, advice, suggestion] = typeProfiles[type];
  document.querySelector("#typeCode").textContent = type;
  document.querySelector("#typeName").textContent = name;
  document.querySelector("#description").textContent = description;
  document.querySelector("#insight").textContent = insight;
  document.querySelector("#advice").textContent = advice;
  document.querySelector("#suggestion").textContent = suggestion;
  document.querySelector("#scoreGrid").innerHTML = buildScoreCards();

  progressBar.style.width = "100%";
  stepText.textContent = "완료";
  questionCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
}

function buildScoreCards() {
  const rows = [
    ["EI", "내향 I", "외향 E"],
    ["SN", "감각 S", "직관 N"],
    ["TF", "사고 T", "감정 F"],
    ["JP", "판단 J", "인식 P"]
  ];

  return rows.map(([axis, left, right]) => {
    const score = state.scores[axis];
    const percent = Math.round((Math.abs(score) / 6) * 100);
    const label = score <= 0 ? left : right;
    return `
      <div class="score-card">
        <span>${left} · ${right}</span>
        <strong>${label}</strong>
        <div class="meter"><div style="width: ${Math.max(18, percent)}%"></div></div>
      </div>
    `;
  }).join("");
}

function restart() {
  state.index = 0;
  state.scores = { EI: 0, SN: 0, TF: 0, JP: 0 };
  resultCard.classList.add("hidden");
  questionCard.classList.remove("hidden");
  renderQuestion();
}

restartBtn.addEventListener("click", restart);
renderQuestion();
