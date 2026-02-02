throw new Error(`The docker library should ONLY be accessed via the CLI to manage containers.
Please use the following commands:

- nx run @lambda-studio/docker:up
- nx run @lambda-studio/docker:down
- nx run @lambda-studio/docker:logs
`);
