class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        const operators = new Map([
            ["+", (a:number, b:number) => a + b],
            ["-", (a:number, b:number) => a - b],
            ["*", (a:number, b:number) => a * b],
            ["/", (a:number, b:number) => (b !== 0 ? a / b : NaN)],
        ]);

        let stack = [];

        for(let i = 0; i < tokens.length; i++){
            if(operators.get(tokens[i])){
                const operation = operators.get(tokens[i]);
                stack[stack.length - 2] = Math.trunc(operation(stack[stack.length - 2], stack[stack.length - 1]));
                stack.pop();
            }else{
                stack.push(+tokens[i]);
            }
        }

        return stack[0];
    }
}
