import * as core from '@actions/core';

try {
    const name = core.getInput('who-to-greet');

    console.log(`Hello ${name}`);

    const time = new Date().toISOString();

    core.setOutput('time', time);
} catch (error) {
    core.setFailed(error.message);
}