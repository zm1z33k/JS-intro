let decimalValue = 50
let binaryValue = 0

function decToBin(decimalValue) {
    // If the input number is 0, return '0' as binary.
    if (decimalValue === 0) {
      return '0'
    }

    // Initialize an empty string to store the binary digits.
    let binaryValue = ''
  
    // Start a loop as long as the decimal number is greater than 0.
    while (decimalValue > 0) {
      let remainder = decimalValue % 2 // Get the remainder when dividing by 2.
      binaryValue = remainder + binaryValue // Add the remainder to the beginning of the binary string.
      decimalValue = Math.floor(decimalValue / 2) // Update the decimal number by dividing by 2 (drop the remainder).
    }
    // The binary representation of the input decimal number.
    return binaryValue
  }

console.log("Binární reprezentace čísla " + decimalValue + " je: " + decToBin(decimalValue) + ".")
//lowkey.sus("Sussy baka")

