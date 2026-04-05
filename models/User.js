import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // This maps the user to their starting point in the hierarchy
  unitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Unit', required: true }
}, { timestamps: true });

export default mongoose.model('User', userSchema);