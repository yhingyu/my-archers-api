/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

async function testAllUsers() {
  console.log('Testing all seeded users...\n');
  
  const testUsers = [
    // Admin
    { email: 'admin@archeryclub.com', password: 'admin123', role: 'ADMIN' },
    
    // Coaches
    { email: 'coach1@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'coach2@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'coach3@archeryclub.com', password: 'coach123', role: 'COACH' },
    
    // Archers
    { email: 'archer1@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer2@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer3@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer4@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer5@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer6@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer7@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer8@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer9@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer10@archeryclub.com', password: 'archer123', role: 'ARCHER' },
  ];

  let successCount = 0;
  let failCount = 0;

  for (const user of testUsers) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: user.email,
        password: user.password
      });
      
      if (response.data.access_token) {
        console.log(`✅ ${user.role.padEnd(6)} - ${user.email}`);
        successCount++;
      } else {
        console.log(`❌ ${user.role.padEnd(6)} - ${user.email}: No token received`);
        failCount++;
      }
    } catch (error: any) {
      console.log(`❌ ${user.role.padEnd(6)} - ${user.email}: Login failed`);
      failCount++;
    }
  }

  console.log(`\n📊 Summary:`);
  console.log(`✅ Successful logins: ${successCount}`);
  console.log(`❌ Failed logins: ${failCount}`);
  console.log(`📈 Total users tested: ${testUsers.length}`);
  
  if (successCount === testUsers.length) {
    console.log(`\n🎉 All seeded users are working correctly!`);
    console.log(`   - 1 Admin user`);
    console.log(`   - 3 Coach users`);
    console.log(`   - 10 Archer users`);
  }
}

testAllUsers().catch(console.error);