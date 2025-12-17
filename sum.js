const {DisgustinFlavorError} = require('./error.js')
const axios =require( 'axios')

function sum(a, b) {
  return a + b;
}

const myData = {
  one: 1,
  two: 2
}
const data = function () {
  return myData
}

function drinkAll(callback, flavors = ["Strawberry", "Lemon"]) {
  if (flavors) {
    callback(flavors)
  }
}

const drinks = {
  beer: 'Gueness',
  soda: "Sprite",
  shots: "Gin"
}

function anotherDrink(x = 'Greetings, programm!', y = 10) {
  return 'Hello There'
}

function drinkFlavor(flavor) {
  if (flavor == 'Octopus') {
    throw new DisgustinFlavorError('yuck, octopus flavor')
  }
}

class Cat { }

function getCat(fn) {
  return fn(new Cat())
}

function randocall(fn) {
  return fn(Math.floor(Math.random() * 6 + 1))
}

function assertionCall(callback1, callback2) {
  callback1(myData)
  callback2(myData)
}

async function fetchData() {
  const url = 'https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1'
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZDgzMjYxN2E5MmFmZjlkYjFjNTE1ODJmNmI2NzBiMiIsIm5iZiI6MTc2MzU2NTYzMC4xNzQsInN1YiI6IjY5MWRlMDNlZWM5YzY5Y2FhYmZjMjE1MCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.lhBB3PCkRCq-YW0RDNTtKfi0QgYuc-9FLoY-dIOq8Ao`,
    },
  };

  // const data = await fetch(url, options).then(data => data.json()).then(json => console.log(json))
  return await fetch(url, options)
}

function forEach(items, callback) {
  for (const item of items) {
    callback(item)
  }
}

class Users {
  static async all() {
    return await axios.get('https://dog.ceo/api/breeds/list/all').then(resp => resp.data)
  }
}

const foo = 'foo'
const bar = () => 'bar'
// export default () => 'baz'

module.exports =  {foo, bar, Users, forEach, fetchData, assertionCall, sum, myData, drinkAll, anotherDrink, drinks, drinkFlavor, getCat, Cat, randocall}
