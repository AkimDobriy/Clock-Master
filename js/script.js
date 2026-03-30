// let date = new Date().getHours()
// let minut = new Date().getMinutes()
// let secund = new Date().getSeconds()
// console.log(secund);


const hours = document.querySelector(".hours"),
    minutes = document.querySelector(".minutes"),
    h = document.querySelector(".h"),
    m = document.querySelector(".m"),
    s = document.querySelector(".s")



const clock = () => {
    const hour = new Date().getHours(),
        minut = new Date().getMinutes(),
        second = new Date().getSeconds();

    if (minut < 10) {
        minutes.textContent = `0${minut}`
    } else {
        minutes.textContent = minut
    }

    if (hour < 10) {
        hours.textContent = `0${hour}`
    } else {
        hours.textContent = hour
    }

    s.style.transform = `rotate(${second * 6}deg)`
    m.style.transform = `rotate(${minut * 6}deg)`
    h.style.transform = `rotate(${hour * 6}deg)`

    setTimeout(() => {
        clock()
    }, 1000);

}

clock()

// setTimeout(() => {
//     console.log(1);

// }, 1000);

// setInterval(() => {
//     console.log(1);

// }, 1000);

const tabsItem = [...document.querySelectorAll(".tabsItem")],
    tabsContentItem = [...document.querySelectorAll(".tabsContentItem")];

tabsItem.forEach((btn, i) => {
    btn.addEventListener('click', () => {

        if (i == 0) {
            tabsItem[0].classList.add("active")
            tabsItem[1].classList.remove("active")
            tabsContentItem[0].classList.add("active")
            tabsContentItem[1].classList.remove("active")
        } else {
            tabsItem[1].classList.add("active")
            tabsItem[0].classList.remove("active")
            tabsContentItem[1].classList.add("active")
            tabsContentItem[0].classList.remove("active")
        }

    })

})

const stopwatchMseconds = document.querySelector(".stopwatch__mseconds"),
    stopwatchSeconds = document.querySelector(".stopwatch__seconds"),
    stopwatchMinutes = document.querySelector(".stopwatch__minutes"),
    stopwatchBtn = document.querySelector(".stopwatch__btn"),
    tabsLinkSpan = document.querySelector(".tabsLink__span");




let stop;


const secundomer = () => {

    stopwatchMseconds.textContent++

    if (stopwatchMseconds.textContent >= 99) {
        stopwatchSeconds.textContent++
        stopwatchMseconds.textContent = 0
    }

    if (stopwatchSeconds.textContent >= 59) {
        stopwatchMinutes.textContent++
        stopwatchSeconds.textContent = 0
    }


    stop = setTimeout(() => {
        secundomer()
    }, 10);
}

stopwatchBtn.addEventListener("click", () => {
    if (stopwatchBtn.textContent == 'start') {
        secundomer()
        stopwatchBtn.textContent = 'stop'
        tabsLinkSpan.classList.add("active")
    } else if (stopwatchBtn.textContent == 'stop') {
        clearInterval(stop)
        stopwatchBtn.textContent = 'clear'
         tabsLinkSpan.classList.add("active_clear")
    } else if (stopwatchBtn.textContent == 'clear') {
        stopwatchMseconds.textContent = 0
        stopwatchSeconds.textContent = 0
        stopwatchMinutes.textContent = 0
        stopwatchBtn.textContent = 'start'
        tabsLinkSpan.classList.remove("active")
        tabsLinkSpan.classList.remove("active_clear")
    }
})