import {getHierarchyForUser, createUnit, updateUnit} from '../services/unitService.js';
import unitRepo from '../repositories/unitRepository.js';

// Get the hierarchy based on the user's assigned unit (Access Control)
export const getHierarchy = async (req, res) => {
  try {
    if (!req.user || !req.user.unitId) {
      return res.status(401).json({ message: "No unit assigned to this user" });
    }

    const tree = await getHierarchyForUser(req.user.unitId);
    
    if (!tree) {
      // This will only trigger if the unitId in the token doesn't exist in DB
      return res.status(404).json({ message: "Hierarchy not found for this ID" });
    }

    return res.status(200).json(tree);
    
  } catch (error) {
    return res.status(500).json({ message: "Error fetching hierarchy", error: error.message });
  }
};

// Create a new police unit
const createUnitController = async (req, res) => {
  try {
    const newUnit = await createUnit(req.body);
    return res.status(201).json(newUnit);
  } catch (error) {
    return res.status(400).json({ message: "Error creating unit", error: error.message });
  }
};

// Update an existing unit
const updateUnitController = async (req, res) => {
  try {
    const updated = await updateUnit(req.params.id, req.body);
    return res.status(200).json(updated);
  } catch (error) {
    return res.status(400).json({ message: "Error updating unit", error: error.message });
  }
};

// Delete a unit
const deleteUnitController = async (req, res) => {
  try {
    await unitRepo.remove(req.params.id);
    return res.status(200).json({ message: "Unit deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: "Error deleting unit", error: error.message });
  }
};

export default { getHierarchy, createUnitController, updateUnitController, deleteUnitController };