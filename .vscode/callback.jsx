
function delayedMessage(message, delay, callback) {
    setTimeout(() => {
        console.log(message);
        callback(); 
    }, delay);
}


delayedMessage("First message after 1 second", 1000, () => {
    delayedMessage("Second message after 2 seconds", 2000, () => {
        delayedMessage("Third message after 3 seconds", 3000, () => {
            console.log("All messages printed!");
        });
    });
});
