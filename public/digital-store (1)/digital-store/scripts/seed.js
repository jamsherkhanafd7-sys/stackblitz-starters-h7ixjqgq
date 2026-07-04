const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      easypaisaNumber: "03XX-XXXXXXX",
      easypaisaAccountName: "Your Name",
    },
  });
  console.log("Seed complete: default EasyPaisa settings created.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
