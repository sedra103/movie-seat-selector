const seatEl = document.getElementById('seat')
const reservedSeats = ["1-4","3-5","3-6","3-7","2-2","2-1","2-8"]



if (!seatEl) {
    console.error('No element with id "seat" found')
} else {
    let html = ''
    for (let row = 0; row < 4; row++) {
        html += `<div class="seat-row">`
        for (let i = 0; i < 9; i++) {
            const isReserved = reservedSeats.includes(`${row}-${i}`)
            const availablity = isReserved ? 'reserved' : 'available'
            const isDisabled = isReserved ? 'disabled' : ''
            html += `
                <label class="seat-label ${availablity}" data-row="${row}" data-seat="${i}">
                    <input class="seat-checkbox" type="checkbox" ${isDisabled} data-row="${row}" data-seat="${i}" id="seat-${row}-${i}">
                    <img src="seat-icon.png" class="seat-icon" alt="row ${row} seat ${i}">
                </label>`
            
        }
        html += `</div>`
    }
    
    seatEl.innerHTML = html
    seatEl.addEventListener('change', function (e) {
        if (e.target.classList.contains("seat-checkbox")) {
            const selectedSeat = e.target
            const labelEl = selectedSeat.parentElement
            labelEl.classList.toggle('selected',selectedSeat.checked)
        }
    })

    
}