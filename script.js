$(document).ready(function() {
    const socket = io.connect();

    function showError(message) {
        $('#errorMessage').text(message).fadeIn();
    }

    function clearError() {
        $('#errorMessage').fadeOut();
    }

    $('#rideForm').on('submit', function(event) {
        event.preventDefault();
        clearError();

        const rideData = {
            destination: $('#destination').val(),
            date: $('#date').val(),
            time: $('#time').val(),
            seats: $('#seats').val(),
            userId: $('#userId').val()
        };

        if (!rideData.destination || !rideData.date || !rideData.time || !rideData.seats) {
            showError('Please fill in all fields.');
            return;
        }

        $.ajax({
            type: 'POST',
            url: '/api/rides',
            data: JSON.stringify(rideData),
            contentType: 'application/json',
            success: function(response) {
                $('#rideForm')[0].reset();
                socket.emit('newRide', response);
                alert('Ride posted successfully!');
            },
            error: function(xhr) {
                showError(xhr.responseJSON.message || 'An error occurred while posting the ride.');
            }
        });
    });

    socket.on('rideUpdate', function(data) {
        // Update the UI with the new ride data
        $('#rideList').append(`
            <div class="ride-item">
                <h3>${data.destination}</h3>
                <p>Date: ${data.date} | Time: ${data.time} | Seats: ${data.seats}</p>
            </div>
        `);
    });

    $('#rideList').on('click', '.ride-item', function() {
        const rideDetails = $(this).find('h3').text();
        alert(`You selected: ${rideDetails}`);
    });
}); 

// CSS for styling
const style = `
    body {
        font-family: 'Arial', sans-serif;
        background-color: #f9f9f9;
        color: #333;
        margin: 0;
        padding: 20px;
    }
    #rideForm {
        background: #fff;
        border-radius: 8px;
        padding: 20px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        margin-bottom: 20px;
    }
    input, select {
        width: 100%;
        padding: 10px;
        margin: 10px 0;
        border: 1px solid #ccc;
        border-radius: 4px;
        transition: border-color 0.3s;
    }
    input:focus, select:focus {
        border-color: #007bff;
        outline: none;
    }
    .error {
        color: red;
        display: none;
        margin-bottom: 10px;
    }
    .ride-item {
        background: #fff;
        border-radius: 8px;
        padding: 15px;
        margin: 10px 0;
        box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
        transition: transform 0.2s;
    }
    .ride-item:hover {
        transform: scale(1.02);
    }
`;

$('<style>').text(style).appendTo('head');