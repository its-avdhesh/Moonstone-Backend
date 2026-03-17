require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Admin = require('../src/models/admin.model');

const seedAdmin = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing admins (optional - remove if you want to keep existing admins)
    await Admin.deleteMany({});
    console.log('Cleared existing admins');

    // Create admin credentials
    const adminData = {
      email: 'admin@moonstone.com',
      password: 'admin123',
      name: 'Super Admin',
      role: 'superadmin',
      clubId: null // Super admin doesn't need a club
    };

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(adminData.password, saltRounds);

    // Create admin
    const admin = new Admin({
      email: adminData.email,
      passwordHash: hashedPassword,
      name: adminData.name,
      role: adminData.role,
      clubId: adminData.clubId
    });

    await admin.save();

    console.log('✅ Admin created successfully!');
    console.log('📧 Email:', adminData.email);
    console.log('🔑 Password:', adminData.password);
    console.log('👤 Name:', adminData.name);
    console.log('🔐 Role:', adminData.role);
    console.log('🆔 Admin ID:', admin._id);

  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
};

// Run the seed
seedAdmin();
