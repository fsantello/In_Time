const endDateInput = document.getElementById("endDate");
const startBtn = document.getElementById("startBtn");
const feedback = document.getElementById("feedback");

const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let timerId = null;

const pad = (value) => String(value).padStart(2, "0");

const updateDisplay = ({ hours, minutes, seconds }) => {
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
};

const showFeedback = (message) => {
  feedback.textContent = message;
};

const calculateRemaining = (targetDate) => {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (Number.isNaN(diff)) {
    return { diff: NaN };
  }

  if (diff <= 0) {
    return { diff: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { diff, hours, minutes, seconds };
};

const startTimer = () => {
  const value = endDateInput.value;

  if (!value) {
    showFeedback("Escolha uma data e hora para iniciar o timer.");
    return;
  }

  const targetDate = new Date(value);
  const remaining = calculateRemaining(targetDate);

  if (Number.isNaN(remaining.diff)) {
    showFeedback("Formato de data inválido. Tente novamente.");
    return;
  }

  if (remaining.diff === 0) {
    updateDisplay(remaining);
    showFeedback("A data final já foi atingida.");
    return;
  }

  if (timerId) {
    clearInterval(timerId);
  }

  updateDisplay(remaining);
  showFeedback("Timer em andamento.");

  timerId = setInterval(() => {
    const nextRemaining = calculateRemaining(targetDate);

    updateDisplay(nextRemaining);

    if (nextRemaining.diff === 0) {
      showFeedback("Tempo esgotado! 🎉");
      clearInterval(timerId);
      timerId = null;
    }
  }, 1000);
};

startBtn.addEventListener("click", startTimer);

endDateInput.addEventListener("change", () => {
  if (timerId) {
    startTimer();
  }
});

updateDisplay({ hours: 0, minutes: 0, seconds: 0 });
showFeedback("Defina uma data final para começar.");
