import unitRepo from '../repositories/unitRepository.js';
import Unit from '../models/Unit.js';
import mongoose from 'mongoose';

export const getHierarchyForUser = async (unitId) => {
  if (!mongoose.Types.ObjectId.isValid(unitId)) {
    throw new Error("Invalid unit ID");
  }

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

  if (!results.length) return null;

  const rootNode = results[0];
  const allUnits = [rootNode, ...(rootNode.descendants || [])];

  const idMap = {};

  allUnits.forEach(unit => {
    const id = String(unit._id);
    idMap[id] = {
      _id: id,
      name: unit.name,
      level: unit.level,
      parentId: unit.parentId ? String(unit.parentId) : null,
      children: []
    };
  });

  let tree = null;

  Object.values(idMap).forEach(unit => {
    if (unit.parentId && idMap[unit.parentId]) {
      idMap[unit.parentId].children.push(unit);
    }
    if (unit._id === String(unitId)) {
      tree = unit;
    }
  });

  return tree;
};


// CREATE UNIT
export const createUnit = async (data) => {
  const { parentId } = data;

  // If parentId exists → validate it
  if (parentId) {
    if (!mongoose.Types.ObjectId.isValid(parentId)) {
      throw new Error("Invalid parent ID format");
    }

    const parent = await Unit.findById(parentId);
    if (!parent) {
      throw new Error("Parent unit not found");
    }
  }

  return await unitRepo.create(data);
};


// UPDATE UNIT
export const updateUnit = async (id, data) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid unit ID");
  }

  return await unitRepo.update(id, data);
};


// DELETE UNIT 
export const deleteUnit = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("Invalid unit ID");
  }

  const children = await Unit.findOne({ parentId: id });

  if (children) {
    throw new Error("Cannot delete unit with children");
  }

  return await unitRepo.remove(id);
};