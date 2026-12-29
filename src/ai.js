
export async function getRecipeFromChefClaude(ingredientsArr) {
    return `# Recipe Suggestion

## Ingredients
${ingredientsArr.map(item => `- ${item}`).join("\n")}

## Instructions
1. Prepare your ingredients.
2. Cook them together using your preferred seasonings.
3. Serve and enjoy!
`;
}

export async function getRecipeFromMistral(ingredientsArr) {
    return getRecipeFromChefClaude(ingredientsArr);
}
