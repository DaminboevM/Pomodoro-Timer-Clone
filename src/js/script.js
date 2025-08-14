const time_box = document.getElementById("time-box")
const play = time_box.children[1]
const time = time_box.children[0]
const minut = time.children[0]
const secund = time.children[1]

let currentInterval = null
let remainingTime = 0
let isRunning = false

function saveTimerState() {
  const timerState = {
    remainingTime: remainingTime,
    isRunning: isRunning,
    lastSaved: Date.now(),
  }
  localStorage.setItem("timerState", JSON.stringify(timerState))
}

function loadTimerState() {
  const saved = localStorage.getItem("timerState")
  if (saved) {
    const timerState = JSON.parse(saved)
    remainingTime = timerState.remainingTime
    isRunning = timerState.isRunning

    if (isRunning && timerState.lastSaved) {
      const timePassed = Math.floor((Date.now() - timerState.lastSaved) / 1000)
      remainingTime = Math.max(0, remainingTime - timePassed)

      if (remainingTime <= 0) {
        isRunning = false
        remainingTime = 0
      }
    }

    if (remainingTime > 0) {
      const minutes = Math.floor(remainingTime / 60)
      const seconds = remainingTime % 60
      minut.selectedIndex = minutes
      secund.selectedIndex = seconds
    }

    if (isRunning) {
      play.classList.remove("fa-play")
      play.classList.add("fa-pause")
      startTimer()
    }
  }
}

function startTimer() {
  currentInterval = setInterval(() => {
    remainingTime--

    saveTimerState()

    const minutes = Math.floor(remainingTime / 60)
    const seconds = remainingTime % 60

    minut.selectedIndex = minutes
    secund.selectedIndex = seconds

    if (remainingTime <= 0) {
      clearInterval(currentInterval)
      isRunning = false
      remainingTime = 0

      localStorage.removeItem("timerState")

      play.classList.remove("fa-pause")
      play.classList.add("fa-play")

      alert("Vaqt tugadi!")
    }
  }, 1000)
}

for (let i = 0; i < 60; i++) {
  const optionMinut = document.createElement("option")
  optionMinut.textContent = i < 10 ? `0${i}` : `${i}`
  minut.appendChild(optionMinut)

  const optionSecund = document.createElement("option")
  optionSecund.textContent = i < 10 ? `0${i}` : `${i}`
  secund.appendChild(optionSecund)

  optionMinut.classList.toggle("vaqt-s")
  optionSecund.classList.toggle("vaqt-s")
}

loadTimerState()

function timer() {
  if (isRunning) {
    clearInterval(currentInterval)
    isRunning = false
    saveTimerState()
    return
  }

  if (remainingTime === 0) {
    const m = minut.selectedIndex
    const s = secund.selectedIndex

    if (m + s === 0) return

    remainingTime = m * 60 + s
  }

  isRunning = true
  saveTimerState()

  startTimer()
}

play.addEventListener("click", () => {
  if (play.classList.contains("fa-play")) {
    play.classList.remove("fa-play")
    play.classList.add("fa-pause")
  } else if (play.classList.contains("fa-pause")) {
    play.classList.remove("fa-pause")
    play.classList.add("fa-play")
  }

  timer()
})
