import { db } from "./db";
import { countries, insuranceProducts } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seedDatabase() {
  try {
    console.log("🌱 Database seeding started...");

    // Check if data already exists
    const existingCountries = await db.select().from(countries).limit(1);
    if (existingCountries.length > 0) {
      console.log("⚠️  Database already has data. Skipping seed.");
      return;
    }

    // Seed Countries
    console.log("📍 Seeding countries...");
    const countryData = [
      {
        code: "US",
        name: "United States",
        scenario: 2, // E-visa with docs
        visaFee: "60.00",
        maxStayDays: 90,
        validityDays: 180,
        multipleEntry: true,
        supportedDocumentTypes: ["passport", "id_card", "visa"],
      },
      {
        code: "GB",
        name: "United Kingdom",
        scenario: 2,
        visaFee: "60.00",
        maxStayDays: 90,
        validityDays: 180,
        multipleEntry: true,
        supportedDocumentTypes: ["passport", "id_card", "visa"],
      },
      {
        code: "DE",
        name: "Germany",
        scenario: 3, // Visa-free + insurance
        visaFee: "0.00",
        maxStayDays: 90,
        validityDays: 180,
        multipleEntry: true,
      },
      {
        code: "FR",
        name: "France",
        scenario: 3,
        visaFee: "0.00",
        maxStayDays: 90,
        validityDays: 180,
        multipleEntry: true,
      },
      {
        code: "CN",
        name: "China",
        scenario: 1, // E-visa no docs
        visaFee: "60.00",
        maxStayDays: 30,
        validityDays: 90,
        multipleEntry: false,
      },
      {
        code: "IN",
        name: "India",
        scenario: 1,
        visaFee: "60.00",
        maxStayDays: 30,
        validityDays: 90,
        multipleEntry: false,
      },
      {
        code: "BR",
        name: "Brazil",
        scenario: 1,
        visaFee: "60.00",
        maxStayDays: 90,
        validityDays: 180,
        multipleEntry: true,
      },
      {
        code: "RU",
        name: "Russia",
        scenario: 2,
        visaFee: "60.00",
        maxStayDays: 30,
        validityDays: 90,
        multipleEntry: false,
        supportedDocumentTypes: ["passport", "visa"],
      },
    ];

    await db.insert(countries).values(countryData);
    console.log(`✅ Seeded ${countryData.length} countries`);

    // Seed Insurance Products
    console.log("🏥 Seeding insurance products...");
    const insuranceData = [
      {
        name: "Basic Travel Insurance",
        description: "Essential coverage for your trip to Turkey",
        price: "25.00",
        coverage: {
          medical: "$50,000",
          emergency: "$10,000",
          repatriation: "$25,000",
        },
        isPopular: false,
      },
      {
        name: "Standard Travel Insurance",
        description: "Comprehensive coverage with extra benefits",
        price: "45.00",
        coverage: {
          medical: "$100,000",
          emergency: "$25,000",
          repatriation: "$50,000",
          baggage: "$2,000",
        },
        isPopular: true,
      },
      {
        name: "Premium Travel Insurance",
        description: "Maximum protection for peace of mind",
        price: "75.00",
        coverage: {
          medical: "$250,000",
          emergency: "$50,000",
          repatriation: "$100,000",
          baggage: "$5,000",
          cancellation: "$3,000",
        },
        isPopular: false,
      },
    ];

    await db.insert(insuranceProducts).values(insuranceData);
    console.log(`✅ Seeded ${insuranceData.length} insurance products`);

    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Database seeding failed:", error);
    throw error;
  }
}

// Run seed if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log("✨ Seed script finished");
      process.exit(0);
    })
    .catch((error) => {
      console.error("💥 Seed script failed:", error);
      process.exit(1);
    });
}

export { seedDatabase };
