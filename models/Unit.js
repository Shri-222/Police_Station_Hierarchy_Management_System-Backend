import mongoose from 'mongoose';

const unitSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  level: { 
    type: String, 
    required: true, 
    enum: ['Zone', 'Range', 'District', 'Circle', 'Station'] 
  },
  parentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Unit', 
    default: null 
  }
}, { timestamps: true });

export default mongoose.model('Unit', unitSchema);