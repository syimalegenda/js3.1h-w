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

    const maxWidth = parentBlock.clientWidth - childBlock.clientWidth;
const recursion = () => {
    if (positionX < maxWidth) {
        positionX++
        childBlock.style.left = `${positionX
        }px`
        requestAnimationFrame(recursion)
    }
}
recursion()