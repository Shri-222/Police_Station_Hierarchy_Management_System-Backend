import Unit from '../models/Unit.js';
import mongoose from 'mongoose';

const create = async (data) => await Unit.create(data);

const update = async (id, data) => await Unit.findByIdAndUpdate(id, data, { new: true });

const remove = async (id) => await Unit.findByIdAndDelete(id);

const getDescendants = async (rootUnitId) => {
  return await Unit.aggregate([
    { $match: { _id: new mongoose.Types.ObjectId(rootUnitId) } },
    {
      $graphLookup: {
        from: 'units',               // The collection name
        startWith: '$_id',           // Start looking from this unit
        connectFromField: '_id',
        connectToField: 'parentId',  // Find units where parentId matches
        as: 'descendants'            // Put them in this array
      }
    }
  ]);
};

export default { create, update, remove, getDescendants };