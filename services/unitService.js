import unitRepo from '../repositories/unitRepository.js';
import Unit from '../models/Unit.js';
import mongoose from 'mongoose';

export const getHierarchyForUser = async (unitId) => {
  try {
    const rootId = new mongoose.Types.ObjectId(unitId);

    const results = await Unit.aggregate([
      { $match: { _id: rootId } },
      {
        $graphLookup: {
          from: 'units',
          startWith: '$_id',
          connectFromField: '_id',
          connectToField: 'parentId',
          as: 'descendants'
        }
      }
    ]);

    if (!results || results.length === 0) {
      console.log("No units found for ID:", unitId);
      return null;
    }

    const rootNode = results[0];
    const descendants = rootNode.descendants || [];

    const allUnits = [rootNode, ...descendants];

    const idMap = {};
    const targetIdStr = String(unitId);

    allUnits.forEach(unit => {
      if (unit && unit._id) {
        const idStr = String(unit._id);
        idMap[idStr] = {
          _id: idStr,
          name: unit.name,
          level: unit.level,
          parentId: unit.parentId ? String(unit.parentId) : null,
          children: []
        };
      }
    });

    let tree = null;

    Object.values(idMap).forEach(mappedUnit => {
      const parentIdStr = mappedUnit.parentId;

      if (parentIdStr && idMap[parentIdStr]) {
        idMap[parentIdStr].children.push(mappedUnit);
      }

      if (mappedUnit._id === targetIdStr) {
        tree = mappedUnit;
      }
    });

    return tree;
  } catch (error) {
    console.error("Hierarchy logic error:", error);
    throw error;
  }
};

export const createUnit = async (data) => await unitRepo.create(data);
export const updateUnit = async (id, data) => await unitRepo.update(id, data);
export const deleteUnit = async (id) => {
  // Logic: Check if the unit has children before deleting to maintain integrity
  const children = await Unit.findOne({ parentId: id });
  if (children) {
    throw new Error("Cannot delete a unit that has sub-units (descendants).");
  }
  return await unitRepo.remove(id);
};