//creates object with 2 properties: count and age
const dtoIn = {
    count: 50,
    age: {
      min: 19,
      max: 35,
    },
  }

//creates random number between min and max
const rndInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

//creates random person for each number in input
function generateEmployeeData(input){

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
    //to get miliseconds of date
    const unixTime = 365 * 24 * 60 * 60 * 1000

    //creates array for data
    let employeeData = []
    
    for (let i = 0; i < input.count; i++) {
    
        //creates max and min birth date in Unix time
        let UnixMin = Date.now() - (input.age.min * unixTime)
        let UnixMax = Date.now() - (input.age.max * unixTime)

        //create person that contains gender and birthday
        let person = {
      
            //randomize gender
            gender: rndInt(0, 1) === 0 ? 'male' : 'female',

            //creates random date of birth between min and max Unix time
            birthdate: new Date(rndInt(UnixMin, UnixMax)).toISOString()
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

//get all chart data from employeeData
function main(inputData){

    //prepares object for chartContent
    let chartContent = {
        names: {
            all: {},
            male: {},
            female: {},
            femalePartTime: {},
            maleFullTime: {}
        },
            chartData: {
            all: [],
            male: [],
            female: [],
            femalePartTime: [],
            maleFullTime: []
        }
    }
  
    //for each employee in input, add 1 to the value of the employee's name
    inputData.forEach((employee) => {

        //add employee's name with the value of 1, if exists, add 1 to the value
        if(chartContent.names.all[employee.name]){
            chartContent.names.all[employee.name] += 1
        } else {
            chartContent.names.all[employee.name] = 1
        }

        //add male or female employee's name with the value of 1, if exists, add 1 to the value
        if(chartContent.names[employee.gender][employee.name]){
            chartContent.names[employee.gender][employee.name] += 1
        } else {
            chartContent.names[employee.gender][employee.name] = 1
        }

        //if employee is male with workload 40, add 1 to the value of the employee's name
        if (employee.gender === 'male' && employee.workload === 40) {
            chartContent.names.maleFullTime[employee.name] = (chartContent.names.maleFullTime[employee.name] || 0) + 1
        }

        //if employee is female with workload less than 40, add 1 to the value of the employee's name
        if (employee.gender === 'female' && employee.workload < 40) {
        chartContent.names.femalePartTime[employee.name] = (chartContent.names.femalePartTime[employee.name] || 0) + 1
        }
    })

    //create an entries array for each of the charts objects
    Object.keys(chartContent.names).forEach(key => {

        //creates entries array from names object
        const entries = Object.entries(chartContent.names[key])

        //sorts entries by value
        entries.sort((a, b) => b[1] - a[1])

        //creates chart data from sorted entries
        entries.forEach(entry => {
            chartContent.chartData[key].push({label: entry[0], value: entry[1]})
        })
    })

    //rewrite chartContent to dtoOut to meet the requirements
    let dtoOut = chartContent

    //function return chart array
    return dtoOut
}

//creates desired count of random people and shows their chart
allData = generateEmployeeData(dtoIn)
console.dir(main(allData), {depth: null})