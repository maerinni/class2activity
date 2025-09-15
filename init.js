
// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Counter to track how many times the question has been asked
let ind = 1;

/**
 * Function that repeatedly asks the user for input
 */
function AskName() {
  readline.question('Once upon a time, there were this 2 gurls who tryna figure out class2 activity! Write Next(type "exit" to quit): ', input => {
    
    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks yall, XoXo D3");
      readline.close(); // Close the input stream
      return;
    }

    // Respond differently based on the number of times the question has been asked
    if (ind === 1) {
      console.log("We r very confused in this class!", input);
    } else if (ind === 2) {
      console.log("They slowly figuring it out but it takes time", input);
    } else if (ind === 3) {
      console.log("And they will somewhere in this program., they need to practice hella and work hard.", input);
    }

    // Increment the counter for the next round
    ind = ind + 1;

    // Recursively call the function to keep the loop going
    AskName();
  });
}

// Start the input loop
AskName();