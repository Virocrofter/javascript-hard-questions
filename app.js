/*
Ql. Show rating

Given a rating, display a star (*) for each full rating and a full-stop (.) for each
half rating.

showRating(3) — "™* * *"

showRating (4.5) — "* * * .

showRating (0.5) = "."
*/

function showRating(rating) {
    let ratings = "";
    for (let i = 0; i < Math.floor(rating); ++i) {
        ratings += "*";
        if (i !== Math.floor(rating) - 1) {
            ratings += " ";
        }
    }
    if (!Number.isInteger(rating)) {
        ratings += " .";
    }
    return ratings;
}
        
console.log(showRating(3.5)); 


/*
function showRating(rating) {
// initialise an empty string
// loop through the rounded down rating
// add a star for every iteration
// if its not the last iteration add a space
// if the number is not an integer
// add a full stop
// return it
}
i
console.log(showRating(3.5))

*/






function sortLowToHigh(numbers) {
    return numbers.sort((a, b) => {
        return b - a; 
    })
};

console. log(sortLowToHigh([1, 5, 0, 10, 1000005, 2000, 21])); 

/*
function sortLowToHigh(numbers) {
    return numbers.sort((a, b) =>  b - a)
};

console. log(sortLowToHigh([1, 5, 0, 10, 1000005, 2000, 21])); 
*/


/*
Q3. Sort by highest to lowest price
Given an array of objects, return the prices sorted by high to low.
sortHighToLow ([

{ id: 1, price: 50 },

{ id: 2, price: 30 },

{ id: 3, price: 60 },

{ id: 4, price: 10 },
])

—> 
[{ id: 1, price: 60 },

{ id: 2, price: 50 },

{ id: 3, price: 30 },

{ id: 4, price: 10 }]
*/

function sortHighToLow (numbers) {
    return numbers.sort((a, b) => {
        console. log(b.price, a.price)
        return b.price - a.price
    })
}

console.log(
 sortHighToLow([
    { id: 1, price: 50 },
    { id: 2, price: 0 },
    { id: 3, price: 500 },
  ])
);

/*
function sortHighToLow (numbers) {
    return numbers.sort((a, b) => b.price - a.price);
    })
}

console.log(
 sortHighToLow([
    { id: 1, price: 50 },
    { id: 2, price: 0 },
    { id: 3, price: 500 },
  ])
);
*/




/*
Q4. Promises

On Youtube, watch:

‘The Async Await Episode | Promised”
- Fireship

"Async Await JavaScript ES7"
- Techsith (1.5x Speed)

"Async JS Crash Course - Callbacks, Promises, Async Await”
- Travsery Media (1.5x Speed)
*/


// QUESTION 5


function postsByUser(userId) { 
 fetch("https://jsonplaceholder.typicode.com/posts") 
   .then(res => console. log(res)) 
  console.log(userId);
}

postsByUser(4)


/*
or 


async function postsByUser(userId) { 
 const result = await fetch("https://jsonplaceholder. typicode.com/posts");
 const result = await promise.json()
 const posts = result.filter(element => element.userId === userId)
 console. log(posts)
}
postsByUser (4); 
*/

// QUESTION 6

async function firstSixIncomplete(userId) {

  const promise = await fetch("https://jsonplaceholder.typicode.com/todos");

  const result = await promise.json();

  const incompleteTasks = result.filter(elem => !elem.completed).slice(0, 6);

  console. log(incompleteTasks);
} 

firstSixIncomplete(6);