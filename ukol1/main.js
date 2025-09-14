// binary to decimal
let binaryValue = "10101"
let decimalValue = 0

function BinToDec1 (decimalValue){
    for (let i = 0; i < binaryValue.length; i++){
        decimalValue += binaryValue[binaryValue.length - 1 - i] * Math.pow(2, binaryValue.length  - 1 - i)
    }
    return decimalValue
}

// binary to decimal solution 2
function BinToDec2 (decimalValue){
    let reversibleBinaryValue = binaryValue.split("").reverse().join("")

    for (let i = 0; i < reversibleBinaryValue.length; i++){
        const char = reversibleBinaryValue[i]
        decimalValue += char * Math.pow(16, i)
    }
    return decimalValue
}

//hexadecimal to decimal
let hexValue = "F"

function HexToDec(decimalValue){
    hexValue.split("").reverse().forEach((char, i) => {
        let decimal
        switch (char.toLowerCase()) {
            case 'a':
                decimal = 10
                break;

            case 'b':
                decimal = 11
                break;

            case 'c':
                decimal = 12
                break;

            case 'd':
                decimal = 13
                break;

            case 'e':
                decimal = 14
                break;

            case 'f':
                decimal = 15
                break;
        
            default:
                decimal = parseInt(char)
                break;
        }
        decimalValue += char * Math.pow(16, i)
    })
    return decimalValue
}

console.log(BinToDec2(decimalValue))
