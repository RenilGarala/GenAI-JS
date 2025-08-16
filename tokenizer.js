import { Tiktoken } from "js-tiktoken";
import o200k_base from "js-tiktoken/ranks/o200k_base"; //GPT-4 Turbo
import llama3Tokenizer from "llama3-tokenizer-js";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

console.log("->Select Model");

rl.question("press 1 : GPT-4 Turbo \npress 2 : llama3\n", (number) => {
    switch (number) {
        case "1":
            const enc = new Tiktoken(o200k_base);
            const gptTokens = enc.encode("Hello Renil");
            console.log(`GPT-4o Tokens:`, gptTokens);
            console.log(`GPT-4o Token count: ${gptTokens.length}`);
            break;
        case "2":
            const llamaTokens = llama3Tokenizer.encode("Hello Renil");
            console.log(`LLaMA 3 Tokens:`, llamaTokens);
            console.log(`LLaMA 3 Token count: ${llamaTokens.length}`);
            break;
        default:
            break;
    }
    rl.close();
});

