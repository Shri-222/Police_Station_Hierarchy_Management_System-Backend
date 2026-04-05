import unitService from '../services/unitService.js';
import unitRepo from '../repositories/unitRepository.js';

// Get the hierarchy based on the user's assigned unit (Access Control)
const getHierarchy = async (req, res) => {
  try {
    // The unitId comes from the authMiddleware (req.user)
    const tree = await unitService.getHierarchyForUser(req.user.unitId);
    res.status(200).json(tree);
  } catch (error) {
    res.status(500).json({ message: "Error fetching hierarchy", error: error.message });
  }
};

// Create a new police unit
const createUnit = async (req, res) => {
  try {
    const newUnit = await unitService.createUnit(req.body);
    res.status(201).json(newUnit);
  } catch (error) {
    res.status(400).json({ message: "Error creating unit", error: error.message });
  }
};

// Update an existing unit
const updateUnit = async (req, res) => {
  try {
    const updated = await unitService.updateUnit(req.params.id, req.body);
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Error updating unit", error: error.message });
  }
};

// Delete a unit
const deleteUnit = async (req, res) => {
  try {
    await unitRepo.remove(req.params.id);
    res.status(200).json({ message: "Unit deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting unit", error: error.message });
  }
};

export default { getHierarchy, createUnit, updateUnit, deleteUnit };