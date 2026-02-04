// 1.

function numAdd(n) {
  let sum = 0;
  while (n > 0) {
    sum = sum + (n % 10);
    n = Math.floor(n / 10);
  }
  return sum;
}

console.log(numAdd(1234));

// 2

function square(numArr) {
  return numArr.map((num) => num * num);
}

console.log(square([1, 2, 3, 4]));

// 3.

function MaxMin(numArr) {
  let max = numArr[0];
  let min = numArr[0];

  for (let i = 1; i < numArr.length; i++) {
    if (numArr[i] > max) max = numArr[i];
    if (numArr[i] < min) min = numArr[i];
  }

  return max - min;
}

console.log(MaxMin([3, 7, 2, 9, 1]));

// 4.

function ascVal(numArr) {
  for (let i = 0; i < numArr.length; i++) {
    if (numArr[i + 1] < numArr[i]) return false;
  }
  return true;
}

console.log(ascVal([1, 3, 5, 7]));
console.log(ascVal([1, 5, 3, 7]));

// 5.

function nToArr(n) {
  let arr = [];
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      arr.push("FizzBuzz");
    } else if (i % 3 === 0) {
      arr.push("Fizz");
    } else if (i % 5 === 0) {
      arr.push("Buzz");
    } else {
      arr.push(i);
    }
  }
  return arr;
}

console.log(nToArr(5));

// 6.

function countUpper(string) {
  let count = 0;
  for (let i = 0; i < string.length; i++) {
    if (string[i] >= "A" && string[i] <= "Z") count++;
  }
  return count;
}

console.log(countUpper("Hello World"));

// 7.

function firstLetters(string) {
  let newString = "";
  let wordArr = string.split(" ");

  for (let i = 0; i < wordArr.length; i++) {
    newString = newString + wordArr[i][0].toUpperCase();
  }

  return newString;
}

console.log(firstLetters("John Doe Smith"));

// 8.

function longestWord(string) {
  let wordArr = string.split(" ");
  let longestWordLength = wordArr[0].length;
  let longestWord = wordArr[0];

  for (let i = 0; i < wordArr.length; i++) {
    if (wordArr[i].length > longestWordLength) longestWord = wordArr[i];
  }

  return longestWord;
}

console.log(longestWord("The quick brown fox"));

// 9.

function returnObject(string) {
  let wordArr = string.split(" ");
  let object = {};
  for (let i = 0; i < wordArr.length; i++) {
    if (!object[wordArr[i]]) {
      object[wordArr[i]] = 1;
    } else {
      object[wordArr[i]]++;
    }
  }
  return object;
}

console.log(returnObject("cat dog cat"));

// 10.

function shortenString(string, n) {
  let newWord = "";
  if (string.length > n) {
    for (let i = 0; i < string.length - n; i++) {
      newWord = newWord + string[i];
    }
    newWord = newWord + "...";
  } else {
    newWord = string;
  }
  return newWord;
}

console.log(shortenString("hello world", 5));

// 11.

function maxProfit(numArr) {
  let profitArr = [];
  for (let j = numArr.length - 1; j > 0; j--) {
    for (let i = j - 1; i > 0; i--) {
      profitArr.push(numArr[j] - numArr[i]);
    }
  }

  let maxProfit = profitArr[0];

  for (let i = 1; i < profitArr.length; i++) {
    if (profitArr[i] > maxProfit) maxProfit = profitArr[i];
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4]));
