import { findUserByEmail } from "../modules/auth/repository.js";

async function main() {
    const user = await findUserByEmail(
        "rajesh.sharma@attendease.edu"
    );

    console.dir(user, { depth: null });
}

main();