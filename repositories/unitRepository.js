import Unit from '../models/Unit.js';
import mongoose from 'mongoose';

const create = async (data) => await Unit.create(data);

const update = async (id, data) =>
  await Unit.findByIdAndUpdate(id, data, { new: true });

const remove = async (id) =>
  await Unit.findByIdAndDelete(id);

export default { create, update, remove };