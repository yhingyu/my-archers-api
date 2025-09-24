/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

async function testProfilesExist() {
  console.log('Testing seeded profiles...\n');
  
  const testUsers = [
    { email: 'admin@archeryclub.com', password: 'admin123', role: 'ADMIN' },
    { email: 'coach1@archeryclub.com', password: 'coach123', role: 'COACH' },
    { email: 'archer1@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer5@archeryclub.com', password: 'archer123', role: 'ARCHER' },
    { email: 'archer10@archeryclub.com', password: 'archer123', role: 'ARCHER' },
  ];

  for (const user of testUsers) {
    try {
      // First login to get token
      const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
        email: user.email,
        password: user.password
      });
      
      if (!loginResponse.data.access_token) {
        console.log(`❌ ${user.role} - ${user.email}: Failed to get token`);
        continue;
      }

      const token = loginResponse.data.access_token;
      
      // Then fetch the user's profile
      const profileResponse = await axios.get(`${API_BASE_URL}/profiles/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const profile = profileResponse.data;
      console.log(`✅ ${user.role.padEnd(6)} - ${user.email}`);
      console.log(`   Name: ${profile.firstName || 'N/A'} ${profile.lastName || 'N/A'}${profile.suffix ? ' ' + profile.suffix : ''}`);
      console.log(`   DOB: ${profile.dob || 'N/A'}`);
      console.log(`   Phone: ${profile.phone || 'N/A'}`);
      console.log(`   City: ${profile.city || 'N/A'}`);
      if (profile.schoolName) {
        console.log(`   School: ${profile.schoolName}`);
      }
      console.log(`   Joined: ${profile.dateJoined || 'N/A'}`);
      console.log('');

    } catch (error: any) {
      console.log(`❌ ${user.role} - ${user.email}: Failed to fetch profile`);
      if (error.response) {
        console.log(`   Error: ${error.response.data.message || error.response.statusText}`);
      } else {
        console.log(`   Error: ${error.message}`);
      }
      console.log('');
    }
  }
}

async function testProfilesCount() {
  try {
    // Login as admin to get all profiles
    const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'admin@archeryclub.com',
      password: 'admin123'
    });

    const token = loginResponse.data.access_token;
    
    const profilesResponse = await axios.get(`${API_BASE_URL}/profiles`, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    const profiles = profilesResponse.data;
    console.log(`📊 Total profiles in database: ${profiles.length}`);
    
    // Count by role
    const roleCounts = profiles.reduce((acc: any, profile: any) => {
      const role = profile.user?.role || 'UNKNOWN';
      acc[role] = (acc[role] || 0) + 1;
      return acc;
    }, {});

    console.log(`   Admin profiles: ${roleCounts.ADMIN || 0}`);
    console.log(`   Coach profiles: ${roleCounts.COACH || 0}`);
    console.log(`   Archer profiles: ${roleCounts.ARCHER || 0}`);

  } catch (error: any) {
    console.log('❌ Failed to fetch profiles count');
    if (error.response) {
      console.log(`   Error: ${error.response.data.message || error.response.statusText}`);
    } else {
      console.log(`   Error: ${error.message}`);
    }
  }
}

async function main() {
  await testProfilesExist();
  await testProfilesCount();
  console.log('\n🎉 Profile testing completed!');
}

main().catch(console.error);