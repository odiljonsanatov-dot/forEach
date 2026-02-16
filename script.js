let users = [
  { name: "Ali", age: 15 },
  { name: "Vali", age: 17 },
  { name: "Sami", age: 13 }
];


for (let i = 0; i < users.length; i++) {
  for (let j = 0; j < users.length - 1; j++) {

    if (users[j].age > users[j + 1].age) {

      let temp = users[j];
      users[j] = users[j + 1];
      users[j + 1] = temp;
    }
  }
}


for (let i = 0; i < users.length; i++) {
  console.log(users[i].name);
}
/* ------------------------------------------------- */
let students = [
  { name: "Ali" },
  { name: "Vali" },
  { name: "Sami" }
]
let StudentName_S = [];

students.forEach(person => {
    if(person.name.includes("S")){
        StudentName_S.push(person.name);
    }
});
console.log(StudentName_S);
/* ---------------------------------------------------- */
let city = [];

students.forEach(person => {
    if(person.city){
        city.push(person.city);
    }
});
/* ==================================================== */
let citizens = [
  { name: "Ali" },
  { name: "Vali" }
]
citizens.forEach(person => {
  person.isActive = true;
});

console.log(citizens);
/* ==================================================== */
let email = [
  { name: "Ali", email: "ali@gmail.com" },
  { name: "Vali", email: "vali@yahoo.net" }
]

let com = [];
let net = [];

email.forEach(person => {
  if (person.email.includes(".com")) {
    com.push(person);
  } else if (person.email.includes(".net")) {
    net.push(person);
  }
});

console.log(com);
console.log(net);
/* ================================= */
let names = ["Ali", "Vali"]
let ages = [15, 17]

let DataNames = {}
let DataAges = {}

names.forEach(name => {
  if (name.includes(names)) {
    DataNames.push(name);
  }else if (ages.includes(ages)) {
    DataAges.push(ages);
  }
});

console.log(DataNames);
console.log(DataAges);

/* =============================== */

let cities = [
  { name: "Ali", city: "Tashkent" },
  { name: "Vali", city: "Samarkand" }
]
cities.forEach(person => {
  person.city = person.city.replace("Tashkent", "Toshkent");
});

console.log(cities);
/* =============================== */
let eighth = [
  { name: "Ali" },
  { name: "Vali" }
]

console.log("Пользователь: " + eighth[0].name);
console.log("Пользователь: " + eighth[1].name);

/* ========= */
let math = [
  { name: "Ali", age: 15 },
  { name: "Vali", age: 17 }
]
console.log(math[0].age + math[1].age);

/* ============================ */
let numbers = [5, 12, 18, 7, 25];
let lessThan10 = [];
let between10And20 = [];
let greaterThan20 = [];

numbers.forEach(num => {
  if (num < 10) {
    lessThan10.push(num);
  } else if (num >= 10 && num <= 20) {
    between10And20.push(num);
  } else {
    greaterThan20.push(num);
  }
});
console.log(lessThan10);
console.log(between10And20);
console.log(greaterThan20);
