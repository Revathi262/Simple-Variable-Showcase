// Declare variables
var myNumber = 42;           // number
let myString = "Hello World"; // string
const myBoolean = true;       // boolean

// Display value and type
console.log("myNumber:", myNumber, "Type:", typeof myNumber);
console.log("myString:", myString, "Type:", typeof myString);
console.log("myBoolean:", myBoolean, "Type:", typeof myBoolean);

// Re-assign var and let
myNumber = 100;
myString = "New String";
console.log("After reassigning:");
console.log("myNumber:", myNumber);
console.log("myString:", myString);

// Try re-assign const (will throw an error)
try {
  myBoolean = false; // ❌ This will cause an error
} catch (error) {
  console.error("Error while reassigning const:", error.message);
}
