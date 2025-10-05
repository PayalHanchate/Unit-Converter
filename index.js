convertBtn=document.getElementById("convert-Btn")
inputEl= document.getElementById("input-el")
lengthEl= document.getElementById("length-el")
volumeEl= document.getElementById("volume-el")
massEl= document.getElementById("mass-el")

convertBtn.addEventListener("click", function(){
    let inputValue = inputEl.value

    let feet = (inputValue * 3.28084).toFixed(3)
    let meters = (inputValue / 3.28084).toFixed(3)
    lengthEl.textContent = `${inputValue} meters = ${feet} feet | ${inputValue} feet = ${meters} meters`

    let gallons = (inputValue * 0.264172).toFixed(3)
    let liters = (inputValue / 0.264172).toFixed(3)
    volumeEl.textContent = `${inputValue} liters = ${gallons} gallons | ${inputValue} gallons = ${liters} liters`

    let pounds = (inputValue * 2.20462).toFixed(3)
    let kilos = (inputValue / 2.20462).toFixed(3)
    massEl.textContent = `${inputValue} kilos = ${pounds} pounds | ${inputValue} pounds = ${kilos} kilos`
})      


