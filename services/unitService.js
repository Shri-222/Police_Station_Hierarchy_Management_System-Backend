import unitRepo from '../repositories/unitRepository.js';

// Helper function to turn a flat list into a tree
const buildTree = (list, parentId = null) => {
  return list
    .filter(item => String(item.parentId) === String(parentId))
    .map(item => ({
      ...item,
      children: buildTree(list, item._id)
    }));
};

const getHierarchyForUser = async (userUnitId) => {
  const results = await unitRepo.getDescendants(userUnitId);
  if (!results || results.length === 0) return [];

  const root = results;
  const allUnits = [root, ...root.descendants];

  // We start the tree from the parent of the root unit to include the root itself
  return buildTree(allUnits, root.parentId);
};

const createUnit = async (data) => await unitRepo.create(data);

const updateUnit = async (id, data) => await unitRepo.update(id, data);

export default { getHierarchyForUser, createUnit, updateUnit, buildTree };