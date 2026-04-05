import mongoose from 'mongoose';
import fs from 'fs'
import {parse} from 'csv-parser/sync';
import 'dotenv/config';
import Unit from './models/Unit.js';
import User from './models/User.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to DB. Wiping old data...");

    await Unit.deleteMany({});
    await User.deleteMany({});

    // 1. Read the file content manually
    const fileContent = fs.readFileSync('./data.csv', 'utf-8');

    // 2. Parse CSV synchronously into an array
    const records = parse(fileContent, {
      columns: true, // Automatically uses the first line as headers
      skip_empty_lines: true,
      trim: true
    });

    console.log(`✅ CSV Parsed. Found ${records.length} rows. Starting DB Save...`);

    const createdUnits = new Map();

    // 3. Process every row and build the hierarchy
    for (const row of records) {
      // Ensure these match your CSV headers exactly (e.g., Zone, Range, District)
      const levels = ['Zone', 'Range', 'District', 'Circle', 'Station'];
      let parentId = null;

      for (const level of levels) {
        const unitName = row[level];
        if (!unitName) continue;

        const key = `${level}-${unitName}`;

        if (!createdUnits.has(key)) {
          const newUnit = await Unit.create({
            name: unitName,
            level: level,
            parentId: parentId
          });
          createdUnits.set(key, newUnit);
          console.log(`Saved: ${level} -> ${unitName}`);
        }

        // The current unit becomes the parent for the next level in this row
        parentId = createdUnits.get(key)._id;
      }
    }

    // 4. Create the Test User for the recruiter to use
    const someDistrict = await Unit.findOne({ level: 'District' });
    if (someDistrict) {
      await User.create({
        name: "Test Officer",
        email: "test@police.gov",
        password: "password123",
        unitId: someDistrict._id
      });
      console.log("✅ Test User Created: test@police.gov / password123");
    }

    console.log("🏁 SUCCESS: All units and hierarchy links saved.");
    process.exit(0);

  } catch (error) {
    console.error("❌ Seed Error:", error.message);
    process.exit(1);
  }
};

seedData();