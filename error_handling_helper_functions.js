// ✅ TODO: Create a function that validates user input
function validateInput(input) {
  try {
    if (input === undefined || input === null) {
      throw new Error("Input cannot be null or undefined.");
    }
    if (typeof input !== "string") {
      throw new TypeError("Input must be a string.");
    }
    if (input.trim() === "") {
      throw new RangeError("Input cannot be an empty string.");
    }

    return "✅ Input is valid!";
  } catch (error) {
    return `❌ Validation error: ${error.message}`;
  }
}

// ✅ TODO: Create a function that demonstrates multiple error types
function demonstrateErrors(value) {
  try {
    if (typeof value !== "number") {
      throw new TypeError("Value must be a number.");
    }
    if (isNaN(value)) {
      throw new Error("Value cannot be NaN.");
    }
    if (value < 0) {
      throw new RangeError("Value cannot be negative.");
    }

    return Math.sqrt(value); // Example valid operation
  } catch (error) {
    console.error(`Caught error: ${error.name} - ${error.message}`);
  }
}

// ✅ TODO: Create a collection of helper functions for string manipulation
const stringHelpers = {
  capitalize: function (str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },
  reverse: function (str) {
    return str.split("").reverse().join("");
  },
  toCamelCase: function (str) {
    return str
      .toLowerCase()
      .split(" ")
      .map((word, index) =>
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join("");
  },
};

// ✅ TODO: Create helper functions for array operations
const arrayHelpers = {
  sum: function (arr) {
    return arr.reduce((a, b) => a + b, 0);
  },
  average: function (arr) {
    return arr.length ? this.sum(arr) / arr.length : 0;
  },
  removeDuplicates: function (arr) {
    return [...new Set(arr)];
  },
  findMax: function (arr) {
    return Math.max(...arr);
  },
};

// ✅ Example Tests
console.log(validateInput("Hello"));       6
console.log(validateInput("   "));         
demonstrateErrors(-5);                     

console.log(stringHelpers.capitalize("hello world"));
console.log(stringHelpers.reverse("JavaScript"));
console.log(stringHelpers.toCamelCase("HELLO WORLD"));

console.log(arrayHelpers.sum([1, 2, 3, 4]));
console.log(arrayHelpers.average([10, 20, 30]));
console.log(arrayHelpers.removeDuplicates([1, 2, 2, 3, 3, 3]));
console.log(arrayHelpers.findMax([5, 10, 2, 8]));
