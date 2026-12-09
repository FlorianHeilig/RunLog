import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  console.log("1. Début, nettoyage");
  await prisma.run.deleteMany();
  await prisma.shoe.deleteMany();
  await prisma.user.deleteMany();

  console.log("2. Création de l'utilisateur");
  const user = await prisma.user.create({
    data: {
      first: "Florian",
      last: "Test",
      shoes: { create: [{ brand: "Asics", model: "Novablast" }] },
    },
    include: { shoes: true },
  });

  const shoe = user.shoes[0];

  console.log("3. Utilisateur créé :", user.id, "/ paire :", shoe?.id);
  await prisma.run.createMany({
    data: [
      {
        date: new Date("2026-12-01"),
        distanceKm: 12,
        time: 46,
        feeling: 1,
        userId: user.id,
        shoeId: shoe.id,
        comment: "Facile",
      },
      {
        date: new Date("2026-12-03"),
        distanceKm: 6,
        time: 32,
        feeling: 3,
        userId: user.id,
        shoeId: shoe.id,
        comment: "Fractionné 6 x 400 m",
      },
      {
        date: new Date("2026-12-06"),
        distanceKm: 42.2,
        time: 170,
        feeling: 5,
        userId: user.id,
      },
    ],
  });
  console.log("4. Sorties créées");
  console.log("Base remplie : 1 utilisateur, 1 paire, 3 sorties");
}

main()
  .catch((erreur) => {
    console.error(erreur);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
