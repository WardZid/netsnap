const appName: string = 'NetSnap';

function greet(name: string): string {
  return `${appName} starting, hello ${name}!`;
}

console.log(greet('world'));
console.log(`Running on Node ${process.version}`);
