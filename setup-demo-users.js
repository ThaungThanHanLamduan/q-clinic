/**
 * Setup Demo Users Script
 * Generates SQL INSERT statements with properly hashed passwords
 * Run: node setup-demo-users.js
 */

const bcrypt = require('bcryptjs');

async function generateDemoUsers() {
  console.log('\n🔐 Generating demo user SQL with hashed passwords...\n');

  const users = [
    {
      email: 'patient@clinic.com',
      password: 'patient123',
      name: 'Test Patient',
      phone: '555-0001',
      role: 'patient',
    },
    {
      email: 'staff@clinic.com',
      password: 'staff123',
      name: 'Test Staff',
      phone: '555-0002',
      role: 'staff',
    },
    {
      email: 'admin@clinic.com',
      password: 'admin123',
      name: 'Test Admin',
      phone: '555-0003',
      role: 'admin',
    },
  ];

  console.log('-- Demo Users SQL Insert Statements');
  console.log('-- Copy and paste this into Supabase SQL Editor AFTER creating tables\n');
  console.log('INSERT INTO users (email, password, name, phone, role) VALUES');

  const insertStatements = [];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    insertStatements.push(
      `  ('${user.email}', '${hashedPassword}', '${user.name}', '${user.phone}', '${user.role}')`
    );
    console.log(`✅ Hashed password for ${user.email} (password: ${user.password})`);
  }

  console.log('\n' + insertStatements.join(',\n') + ';\n');

  console.log('\n📋 Demo Account Credentials:\n');
  users.forEach((user) => {
    console.log(`${user.role.toUpperCase()}:`);
    console.log(`  Email: ${user.email}`);
    console.log(`  Password: ${user.password}\n`);
  });

  console.log('\n✨ Done! Copy the INSERT statement above into Supabase SQL Editor.\n');
}

generateDemoUsers().catch(console.error);
