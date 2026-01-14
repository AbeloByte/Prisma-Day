import { prisma } from "./lib/prisma";

// Main function to run the script
async function main() {
    const user  =  await prisma.user.create({ data :{
        name:"ishowEthiopia",
        email:"ishow@gmail.com"
    }});
    console.log(user);
}


// Execute the main function and handle errors and disconnection
main().catch((e) => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
