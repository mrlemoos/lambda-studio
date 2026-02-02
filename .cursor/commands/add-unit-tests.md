# Add unit tests

Summary: This command is invoked when the agent is tasked with writing unit tests for a file.

## Prompt

The user must include a file in their prompt.
If they don't provide you with a file, respond with "Please mention the file that you want me to help you write the unit tests for."

Write the unit tests for all possible cases in the mentioned file.

Ensure that all test cases respect the rules at `.cursor/rules/testing-guidelines.mdc`.

## Verify your output

Once you finish writing the unit tests, ensure to double-check the unit tests.

Run the unit tests and refine the tests if any errors come up. Fix any errors that come up if the output is not successful.

Ensure to fix all lint errors as well. If you still need to iterate on the file you created, ensure to do so and verify the output every time you finish an iteration.
