require('dotenv').config();
const bcrypt = require('bcryptjs');
const { query } = require('./config/db');

const seed = async () => {
  const users = [
    {
      full_name: 'Rajesh Kumar',
      email: 'employee@apsco.com',
      password: 'employee123',
      role: 'employee',
      department: 'Piping',
      phone: '9800000001',
    },
    {
      full_name: 'Premchand Yadav',
      email: 'executive@apsco.com',
      password: 'executive123',
      role: 'executive',
      department: 'Management',
      phone: '9820473583',
    },
  ];

  console.log('Seeding default users...\n');

  for (const user of users) {
    const hashed = await bcrypt.hash(user.password, 10);

    await query(
      `INSERT INTO users (full_name, email, password, role, department, phone)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (email) DO NOTHING`,
      [user.full_name, user.email, hashed, user.role, user.department, user.phone]
    );

    console.log(`✅ ${user.role.toUpperCase()}`);
    console.log(`   Email    : ${user.email}`);
    console.log(`   Password : ${user.password}`);
    console.log(`   Name     : ${user.full_name}\n`);
  }

  console.log('Done. You can now log in with the credentials above.');
  process.exit(0);
};

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
