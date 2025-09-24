/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

async function testLoginUsers() {
  console.log('Testing seeded users login...\n');
  
  const testUsers = [
    { email: 'admin@archeryclub.com', password: 'admin123', role: 'ADMIN' },
    { email: 'coach1@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'coach2@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'coach3@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'archer1@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer2@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer3@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer4@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer5@archeryclub.com', password: 'archer123', role: 'ARCHER' },
  ];

  for (const user of testUsers) {
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: user.email,
        password: user.password
      });
      
      if (response.data.access_token) {
        console.log(`✅ ${user.role} - ${user.email}: Login successful`);
        console.log(`   Token: ${response.data.access_token.substring(0, 20)}...`);
      } else {
        console.log(`❌ ${user.role} - ${user.email}: No token received`);
      }
    } catch (error: any) {
      console.log(`❌ ${user.role} - ${user.email}: Login failed`);
      if (error.response) {
        console.log(`   Error: ${error.response.data.message || error.response.statusText}`);
      } else {
        console.log(`   Error: ${error.message}`);
      }
    }
  }
}

testLoginUsers().catch(console.error);