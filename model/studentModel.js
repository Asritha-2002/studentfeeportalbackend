import mongoose from "mongoose";
import bcrypt from "bcryptjs";
//console.log(batch, stream, student_id, contact, parentcontact,parent,address,totalFee);
const studentSchema = new mongoose.Schema({
  batch: { type: String, required: true },
  stream: { type: String, required: true },
  student_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  contact: { type: String, required: true },
  parent: { type: String, required: true },
  parentcontact: { type: String, required: true },
  address: { type: String, required: true },
  totalFee: { type: String, required: true },
  feepaid: { type: String, required: true },
  pendingfee:{type:String},
  password: { type: String },
});

// ✅ 1. Before saving: if password not set, use student_id as default
// ✅ 2. Encrypt the password before saving
studentSchema.pre("save", async function (next) {
  // Step 1: Set password = student_id (only if not already set)
  if(!this.pendingfee){
    this.pendingfee= this.totalFee-this.feepaid;

  }
  if (!this.password) {
    this.password = this.student_id;
  }

  // Step 2: Encrypt only if password is new or modified
  if (this.isModified("password")) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }

  next();
});

// ✅ Add a method to compare entered password with stored hash
studentSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const Student = mongoose.model("Student", studentSchema);
export default Student;
