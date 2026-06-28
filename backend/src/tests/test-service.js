import { login } from "../modules/auth/service.js";

async function main() {

    const result = await login(
        "rajesh.sharma@attendease.edu",
        "professor123"
    );

    console.dir(result, { depth: null });

}

main().catch(console.error);