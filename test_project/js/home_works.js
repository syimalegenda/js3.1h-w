    const gmailInput = document.querySelector('#gmail_input')
    const gmailButton = document.querySelector('#gmail_button')
    const gmailResult = document.querySelector('#gmail_result')

    const regEx = /^[a-zA-Z0-9._%+-]+@gmail\.com$/

    gmailButton.addEventListener('click', () => {
        if (regEx.test(gmailInput.value)){
            gmailResult.style.color = "green";
            gmailResult.textContent = "ok"
        }else{ gmailResult.style.color = "red";
               gmailResult.textContent = "not ok"

        }
    })


    const parentBlock = document.querySelector('.parent_block')
    const childBlock = document.querySelector('.child_block')

    let positionX = 0;
    let positionY = 0;

    const maxHeight = parentBlock.clientHeight - childBlock.clientHeight
    const maxWidth = parentBlock.clientWidth - childBlock.clientWidth;
const recursion = () => {
    if (positionX < maxWidth && (positionY === 0)) {
        positionX++
        childBlock.style.left = `${positionX
        }px`
    }

        else if (positionY < maxHeight && (positionX >= maxWidth)){
            positionY++
            childBlock.style.top = `${positionY
            }px`
            
            
        }
        else if(positionY >= maxHeight && (positionX > 0)){
            positionX--
            childBlock.style.left = `${positionX}px`
        }

        else if (positionX === 0 && positionY > 0){
            positionY--
            childBlock.style.top = `${positionY}px`
        }
        requestAnimationFrame(recursion)
    }

recursion()


const start = document.querySelector('#start')
const stop = document.querySelector('#stop')
const reset = document.querySelector('#reset')
const time = document.querySelector('#seconds')

let counter = 0;
let interval

start.addEventListener('click', () => {clearInterval(interval); interval = setInterval(() => {counter++
    time.textContent = counter
    
}, 1000 );})


    stop.addEventListener('click', () => { clearInterval (interval)})

    reset.addEventListener('click', () => { clearInterval (interval) ;counter = 0; time.textContent = counter})
    
    
