import sequelize from "./config/db";
import Entry from "./models/entriesModel";

const seedData = async () => {
  try {
    await sequelize.sync({ force: true });

    const entries = [
      {
        title: "RRR",
        type: "Movie",
        director: "SS Rajamouli",
        budget: "160000000",
        location: "India",
        duration: "148",
        year: "2010",
      },
      {
        title: "Bahubali",
        type: "Movie",
        director: "SS Rajamouli",
        budget: "185000000",
        location: "India",
        duration: "152",
        year: "2008",
      },
      {
        title: "Breaking Bad",
        type: "TV Show",
        director: "Christopher Nolan",
        budget: "3000000",
        location: "USA",
        duration: "47",
        year: "2008",
      },
      {
        title: "Stranger Things",
        type: "TV Show",
        director: "Brad Pitt",
        budget: "8000000",
        location: "USA",
        duration: "51",
        year: "2016",
      },
    ];

    await Entry.bulkCreate(entries);
    console.log("Seed data inserted successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error while seeding data:", error);
    process.exit(1);
  }
};

seedData();
