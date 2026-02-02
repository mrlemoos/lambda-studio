# Add Stories

Summary: This command is used when the agent is tasked with creating a storybook file or editing an existing storybook file for a component.

## Prompt

The user includes a file or component in their prompt.
If they don't provide you with a file or component, respond with "Please mention the file or component you want me to write the stories for."

Before you start writing the stories:

- Take your time and navigate the other stories (i.e., `*.stories.tsx`) to understand the standards.
- Do NOT assume behaviours based on only the props of the component you are writing the stories for; read through the component file and understand its behaviour.

Write the stories for all possible cases in the mentioned component.

Ensure that all accessibility tests pass.

## Verify your output

Once you finish writing the stories, ensure to double-check them.

Run Storybook and refine the stories if any errors come up. Fix any errors that come up if the output is not successful.

Fix all lint errors. If you need to iterate on the file, ensure to do so and verify the output every time you finish an iteration.

Ensure that the file you wrote abides by the rule described at `.cursor/rules/storybook.mdc`.
