
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const bcrypt = require("bcryptjs");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function resetPassword() {
  try {
    await connectDB();

    const email = await askQuestion("Enter admin email: ");
    const newPassword = await askQuestion("Enter new password: ");

    if (newPassword.length < 6) {
      throw new Error("Password must contain at least 6 characters.");
    }

    const admin = await Admin.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    admin.password = await bcrypt.hash(newPassword, 10);

    await admin.save();

    console.log("\nAdmin password reset successfully!");
    console.log("You can now log in using your new password.");
  } catch (error) {
    console.error("\nError:", error.message);
  } finally {
    rl.close();
    const mongoose = require("mongoose");
    await mongoose.disconnect();
  }
}

resetPassword();
