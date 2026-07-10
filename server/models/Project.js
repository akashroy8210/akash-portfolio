import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  sub: { type: String, required: true },
  description: { type: String, required: true },
  tag: { type: String, required: true },
  link: { type: String },
  github: { type: String },
  tags: [{ type: String }],
  iconType: { type: String, default: 'FolderGit2' }
}, { timestamps: true });

export default mongoose.model('Project', projectSchema);
