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

//creates array for data
let employeeData = [] 

//creates random number between min and max
const rndInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

//creates random person for each number in input
function generateEmployeeData(input){
    
  for (let i = 0; i < input; i++) {
    
    //creates max and min birth date in Unix time
    let UnixMin = Date.now() - (dtoIn.age.min * 365 * 24 * 60 * 60 * 1000)
    let UnixMax = Date.now() - (dtoIn.age.max * 365 * 24 * 60 * 60 * 1000)

    //create person that contains gender and birthday
    let person = {
      
        //randomize gender
        gender: rndInt(0, 1) === 0 ? 'male' : 'female',

        //creates random date of birth between min and max Unix time
        dateOfBirth: new Date(rndInt(UnixMin, UnixMax)).toISOString()
    }

    //creates random name and second name according to given gender
    person.name = nameLists[person.gender][rndInt(0, nameLists[person.gender].length - 1)]
    person.secondName = secondNameLists[person.gender][rndInt(0, secondNameLists[person.gender].length - 1)]

    //creates random work load
    person.workload = rndInt(1, 4) * 10

    //pushes person to output array
    employeeData.push(person)
  }

  //function return whole data array
  return employeeData
}

//creates array for statistics
let employeeStatistics = []

function getEmployeeStatistics(employeeData){

  // creates statistic that contains total number of people and number of people with each workload
  let statistic = {
    total: employeeData.length,
    workload10: employeeData.filter(person => person.workload === 10).length,
    workload20: employeeData.filter(person => person.workload === 20).length,
    workload30: employeeData.filter(person => person.workload === 30).length,
    workload40: employeeData.filter(person => person.workload === 40).length
  }
  
  //creates array for age data
  let ageData = []

  //creates array of ages of each person
  employeeData.forEach(person => {
    ageData.push(Math.round(new Date(person.dateOfBirth).getTime() / (365 * 24 * 60 * 60 * 1000)))
  })

  //sorts age data
  ageData.sort((a, b) => a - b)

  //creates variable for average age
  let avgAge = 0

  //creates array of average age of each person
  ageData.forEach(age => {
    avgAge += age
  })

  //creates statistic that contains average age
  statistic.averageAge = Math.round((avgAge / statistic.total) * 10) / 10

  //creates statistic that contains min and max age
  statistic.minAge = Math.floor(ageData[0])
  statistic.maxAge = Math.floor(ageData[ageData.length - 1])

  //creates statistic that contains median age
  statistic.medianAge = ageData.length % 2 === 1 ?
    Math.floor(ageData[Math.floor(ageData.length / 2)]) :
    Math.floor((ageData[ageData.length / 2] + ageData[ageData.length / 2 - 1]) / 2)

  //creates statistic that contains median workload
  statistic.medianWorkload = employeeData.length % 2 === 1 ?
    employeeData[Math.floor(employeeData.length / 2)].workload :
    (employeeData[employeeData.length / 2].workload + employeeData[employeeData.length / 2 - 1].workload) / 2

  //creates counters for females and their workload
  let femaleWorkloadSum = 0
  let femaleSum = 0

  //counts only female employees and their workload
  for (i = 0; i < employeeData.length; i++){
    if (employeeData.gender === 'female'){
      femaleWorkloadSum += person.workload
      femaleSum++
    }
  }

  //creates statistic that contains average workload of female employees
  statistic.averageWomenWorkload = femaleWorkloadSum / femaleSum

  //creates statistic that contains sorted list of people by workload
  statistic.sortedByWorkload = employeeData.sort((a, b) => a.workload - b.workload)

  // pushes statistic to output array
  employeeStatistics.push(statistic)

  //function return statistics array
  return employeeStatistics
}

//creates array for output
let dtoOut = []

//creates random people and shows their statistics
function main(input) {

  //clears array for statistics so it doesn't add up with previous data
  dtoOut.length = 0

  //creates data and statistics for given input
  const data = generateEmployeeData(input)
  const statistics = getEmployeeStatistics(data)

  //creates output array that contains data and statistics
  dtoOut = statistics

  //function return whole dtoOut array
  return dtoOut
}

//creates desired count of random people and shows their statistics
console.dir(main(dtoIn.count), {depth: null})