//creates object with 2 properties: count and age
const dtoIn = {
    count: 50,
    age: {
      min: 19,
      max: 35,
    },
  }
  
//create list with 50 male and 50 female names in separate arrays
const nameLists = {
    male: [
      "Adam",
      "Benjamin",
      "Charles",
      "David",
      "Edward",
      "Frank",
      "George",
      "Henry",
      "Isaac",
      "John",
      "Kevin",
      "Liam",
      "Michael",
      "Nathan",
      "Oliver",
      "Patrick",
      "Quentin",
      "Robert",
      "Stephen",
      "Thomas",
      "Ulysses",
      "Victor",
      "William",
      "Xander",
      "Yosef",
      "Zachary",
      "Andrew",
      "Brian",
      "Christopher",
      "Daniel",
      "Eric",
      "Francis",
      "Gregory",
      "Harry",
      "Ian",
      "Jacob",
      "Kenneth",
      "Lucas",
      "Matthew",
      "Nicholas",
      "Oscar",
      "Peter",
      "Richard",
      "Samuel",
      "Timothy",
      "Vincent",
      "Walter",
      "Xavier",
      "Yan",
      "Zoltan",],
    female: [
      "Alice",
      "Beatrice",
      "Caroline",
      "Diana",
      "Elizabeth",
      "Fiona",
      "Grace",
      "Hannah",
      "Isabella",
      "Julia",
      "Katherine",
      "Lily",
      "Mia",
      "Natalie",
      "Olivia",
      "Penelope",
      "Rachel",
      "Sophia",
      "Tessa",
      "Victoria",
      "Ursula",
      "Vivian",
      "Wendy",
      "Xandra",
      "Yara",
      "Zara",
      "Abigail",
      "Brianna",
      "Catherine",
      "Danielle",
      "Emily",
      "Felicity",
      "Gabriella",
      "Haley",
      "Isabelle",
      "Jessica",
      "Kaitlyn",
      "Lauren",
      "Madison",
      "Natalia",
      "Olga",
      "Paige",
      "Rebecca",
      "Samantha",
      "Tiffany",
      "Vanessa",
      "Willow",
      "Ximena",
      "Yvette",
      "Zoe",]
  }

//create list with 50 male and 50 female second names in separate arrays
const secondNameLists = {
    male: [
    "Smith",
    "Johnson",
    "Brown",
    "Taylor",
    "Miller",
    "Wilson",
    "Moore",
    "Anderson",
    "Jackson",
    "Harris",
    "Martin",
    "Lee",
    "Clark",
    "Lewis",
    "Robinson",
    "Walker",
    "Perez",
    "Hall",
    "Young",
    "Allen",
    "King",
    "Wright",
    "Scott",
    "Green",
    "Baker",
    "Adams",
    "Nelson",
    "Carter",
    "Mitchell",
    "Perez",
    "Roberts",
    "Turner",
    "Phillips",
    "Campbell",
    "Parker",
    "Evans",
    "Edwards",
    "Collins",
    "Stewart",
    "Sanchez",
    "Morris",
    "Rogers",
    "Reed",
    "Cook",
    "Morgan",
    "Cooper",
    "Peterson",
    "Bailey",
    "Reyes"],
    female: [
    "Smithová",
    "Johnsonová",
    "Brownová",
    "Taylorová",
    "Millerová",
    "Wilsonová",
    "Mooreová",
    "Andersonová",
    "Jacksonová",
    "Harrisová",
    "Martinová",
    "Leeová",
    "Clarková",
    "Lewisová",
    "Robinsonová",
    "Walkerová",
    "Perezová",
    "Hallová",
    "Youngová",
    "Allenová",
    "Kingová",
    "Wrightová",
    "Scottová",
    "Greenová",
    "Bakerová",
    "Adamsová",
    "Nelsonová",
    "Carterová",
    "Mitchellová",
    "Perezová",
    "Robertsová",
    "Turnerová",
    "Phillipsová",
    "Campbellová",
    "Parkerová",
    "Evansová",
    "Edwardsová",
    "Collinsová",
    "Stewartv",
    "Sanchezová",
    "Morrisová",
    "Rogersová",
    "Reedová",
    "Cooková",
    "Morganová",
    "Cooperová",
    "Petersonová",
    "Baileyová",
    "Reyesová"],
  }

//creates array for output
let dtoOut = [] 

//creates random number between min and max
const rndInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

function main(input) {

    //creates random person up to 50 people
    for (let i = 0; i <input.count; i++) {
        
        //creates random birth date
        const year = rndInt(2023 - input.age.min, 2023 - input.age.max)
        const month = rndInt(1, 12)
        let day = rndInt(1, 30)
        const hour = rndInt(0, 23)
        const minute = rndInt(0, 59)
        const seconds = rndInt(0, 59)
        const miliseconds = rndInt(0, 999)

        //if month is january, march, may, july, august, october or december, day is set to 31
        if(month === 1 || month === 3 || month === 5 || month === 7 || month === 8 || month === 10 || month === 12) {
            day = rndInt(1, 31)
        } 

        //if month is february and day is bigger than 28, day is set to 28
        if(month === 2 && day > 28) {
            day = 28
        }

        //creates random date of birth
        const dateOfBirth = new Date(year, month, day, hour, minute, seconds, miliseconds).toISOString()

        //create person that contains gender and birthday so far
        let person = {
            gender: rndInt(0, 1) === 0 ? 'male' : 'female',

            birthday: dateOfBirth
        }

        //creates random name and second name according to given gender
        person.name = nameLists[person.gender][rndInt(0, 49)]
        person.secondName = secondNameLists[person.gender][rndInt(0, 49)]

        //creates random work load
        person.workload = rndInt(1, 4) * 10

        //person.id = i

        //pushes person to output array
        dtoOut.push(person) 
    }
    //function return whole dtoOut array
    return dtoOut
}

//console write output data
console.log(main(dtoIn))