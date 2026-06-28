import bcrypt from "bcrypt";
const password = "hello124";
const hash = await bcrypt.hash(password, 10);
console.log(password);
console.log(hash);
const match = await bcrypt.compare(password, hash);
console.log(match);