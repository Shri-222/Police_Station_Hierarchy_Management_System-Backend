import mongoose from 'mongoose';
import fs from 'fs';
import { parse } from 'csv-parse/sync';
import 'dotenv/config';
import Unit from './models/Unit.js';
import User from './models/User.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Cleaning database...");
    await Unit.deleteMany({});
    await User.deleteMany({});

    const fileContent = fs.readFileSync('./data.csv', 'utf-8');
    const records = parse(fileContent, { columns: true, skip_empty_lines: true, trim: true });

    const unitMap = new Map();
    const unitsToPrepare = [];

    // 1. Create all units first
    for (const row of records) {
      const newId = new mongoose.Types.ObjectId();
      unitsToPrepare.push({
        _id: newId,
        name: row.name || "Unnamed Unit",
        level: row.unitType || "Unit",
        unitCode: row.unitCode,
        parentUnitCode: row.parentUnitCode
      });
      unitMap.set(row.unitCode, newId);
    }

    const finalUnits = unitsToPrepare.map(unit => ({
      _id: unit._id,
      name: unit.name,
      level: unit.level,
      parentId: unit.parentUnitCode ? unitMap.get(unit.parentUnitCode) : null
    }));

    await Unit.insertMany(finalUnits);
    console.log(`${finalUnits.length} units saved.`);

    // 2. CRITICAL FIX: Find a valid unit that was JUST saved
    const validUnit = await Unit.findOne({ level: "Range" }) || await Unit.findOne();

    if (validUnit) {
      await User.create({
        name: "Test Officer",
        email: "test@police.gov",
        password: "password123",
        unitId: validUnit._id // This ensures the link is 100% correct
      });
      console.log(`Test User linked to valid Unit: ${validUnit.name}`);
    }

    process.exit(0);
  } catch (err) {
    console.error("Seed Error:", err.message);
    process.exit(1);
  }
};

seedData();