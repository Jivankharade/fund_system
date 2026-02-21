import hre from "hardhat";

async function main() {
    console.log("Deploying CivicPulseDAO contract...");

    const civicPulseDAO = await hre.ethers.deployContract("CivicPulseDAO");

    await civicPulseDAO.waitForDeployment();

    console.log(
        `CivicPulseDAO deployed to ${civicPulseDAO.target}`
    );
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
