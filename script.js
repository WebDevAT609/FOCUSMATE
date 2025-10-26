  // ---------- TIMER ----------
    let timer;
    let timeLeft = 30 * 60; //30 minutes
    let isRunning = false;

    const timeDisplay = document.getElementById("time");
    const startBtn = document.getElementById("start");
    const resetBtn = document.getElementById("reset");

    function updateTimer() {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      timeDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }

    function startTimer() {
      if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
          timeLeft--;
          updateTimer();
          if (timeLeft <= 0) {
            clearInterval(timer);
            alert("Time’s up! Take a short break 🌿");
            isRunning = false;
            timeLeft = 30 * 60;
            updateTimer();
          }
        }, 1000);
      }
    }

    function resetTimer() {
      clearInterval(timer);
      isRunning = false;
      timeLeft = 30 * 60;
      updateTimer();
    }

    startBtn.addEventListener("click", startTimer);
    resetBtn.addEventListener("click", resetTimer);
    updateTimer();

    // ---------- TASKS ----------
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTask");
    const taskList = document.getElementById("taskList");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task.text;
        if (task.completed) li.classList.add("completed");

        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.style.background = "transparent";
        delBtn.style.color = "#ff3333";
        delBtn.style.fontSize = "1rem";
        delBtn.style.cursor = "pointer";
        delBtn.addEventListener("click", () => {
          tasks.splice(index, 1);
          saveTasks();
          renderTasks();
        });

        li.addEventListener("click", () => {
          task.completed = !task.completed;
          saveTasks();
          renderTasks();
        });

        li.appendChild(delBtn);
        taskList.appendChild(li);
      });
    }

    addTaskBtn.addEventListener("click", () => {
      const text = taskInput.value.trim();
      if (text) {
        tasks.push({ text, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = "";
      }
    });

    renderTasks();

    // ---------- QUOTES ----------
    const quotes = [
      "Push yourself, because no one else is going to do it for you.",
      "Focus on being productive instead of busy.",
      "Small steps every day lead to big results.",
      "Your future is created by what you do today, not tomorrow.",
      "Discipline is the bridge between goals and success.",
    ];
    const quoteEl = document.getElementById("quote");
    function showRandomQuote() {
      const random = Math.floor(Math.random() * quotes.length);
      quoteEl.textContent = `"${quotes[random]}"`;
    }
    showRandomQuote();