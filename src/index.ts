const greet = (name: string): string => {
  return `Hello, ${name}! Welcome to TypeScript.`;
};
let user: {
  id: number;
  name: string;
  age?: number;
};
user = {
  id: 1,
  name: "Nhat",
};
console.log(user);
user.age = 25;
console.log(user);
let age: number = 20;
let a = 3;
let price: number = 199.99;
let value: unknown = "hello";
let id: number | string;

id = 10;
id = "USER_10";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}

console.log(greet("Nhat"));
let requestStatus: "success" | "error" | "pending";
requestStatus = "error"; // OK
requestStatus = "success"; // OK
console.log(requestStatus);
// requestStatus = "failed";  // ❌ lỗi
