require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/swiftparcel';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  await Hub.deleteMany({});
  const hubs = await Hub.insertMany([
    {
      name: 'Ahmedabad Central Hub',
      city: 'Ahmedabad',
      pincode: '380001',
      isOperational: true,
    },
    {
      name: 'Surat Express Hub',
      city: 'Surat',
      pincode: '395003',
      isOperational: true,
    },
    {
      name: 'Vadodara North Hub',
      city: 'Vadodara',
      pincode: '390001',
      isOperational: false,
    },
    {
      name: 'Rajkot West Hub',
      city: 'Rajkot',
      pincode: '360001',
      isOperational: true,
    },
  ]);

  console.log(`Seeded ${hubs.length} hubs (1 non-operational).`);

  // Seed default customer and agent accounts if not present
  const existingAgent = await Customer.findOne({ email: 'agent@swiftparcel.com' });
  if (!existingAgent) {
    const hashedPassword = await bcrypt.hash('agent123', 10);
    await Customer.create({
      name: 'SwiftParcel Agent',
      email: 'agent@swiftparcel.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'agent',
    });
    console.log('Seeded agent account: agent@swiftparcel.com / agent123');
  }

  const existingCustomer = await Customer.findOne({ email: 'customer@swiftparcel.com' });
  if (!existingCustomer) {
    const hashedPassword = await bcrypt.hash('customer123', 10);
    await Customer.create({
      name: 'Rucha Vyas',
      email: 'customer@swiftparcel.com',
      password: hashedPassword,
      phone: '9876501234',
      role: 'customer',
    });
    console.log('Seeded customer account: customer@swiftparcel.com / customer123');
  }

  await mongoose.disconnect();
  console.log('Seed complete.');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
