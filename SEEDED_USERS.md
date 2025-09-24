# Seeded User Accounts & Profiles

This document contains the credentials for all seeded user accounts and their associated profiles in the Archer's API system.

## Admin Account (1 user) + Profile
| Email | Password | Role | Name | City | School | Joined |
|-------|----------|------|------|------|--------|--------|
| admin@archeryclub.com | admin123 | ADMIN | Admin Administrator | New York | N/A | 2020-01-01 |

## Coach Accounts (3 users) + Profiles
| Email | Password | Role | Name | City | School | Joined |
|-------|----------|------|------|------|--------|--------|
| coach1@archeryclub.com | coach123 | COACH | Michael Johnson | Brooklyn | Brooklyn Sports Academy | 2021-03-15 |
| coach2@archeryclub.com | coach123 | COACH | Sarah Williams | Queens | Queens Athletic Center | 2021-08-10 |
| coach3@archeryclub.com | coach123 | COACH | David Brown Jr. | Manhattan | Manhattan Elite Sports | 2020-11-20 |

## Archer Accounts (10 users) + Profiles
| Email | Password | Role | Name | City | School | Joined |
|-------|----------|------|------|------|--------|--------|
| archer1@archeryclub.com | archer123 | ARCHER | Emma Davis | Bronx | Bronx High School | 2023-01-15 |
| archer2@archeryclub.com | archer123 | ARCHER | James Wilson | Staten Island | Staten Island Academy | 2023-02-20 |
| archer3@archeryclub.com | archer123 | ARCHER | Olivia Taylor | Brooklyn | Park Slope High School | 2023-03-05 |
| archer4@archeryclub.com | archer123 | ARCHER | William Anderson III | Queens | Jackson Heights College | 2022-09-12 |
| archer5@archeryclub.com | archer123 | ARCHER | Sophia Martinez | Manhattan | Upper West Side Prep | 2023-04-22 |
| archer6@archeryclub.com | archer123 | ARCHER | Alexander Clark | Bronx | Riverdale Country School | 2023-01-08 |
| archer7@archeryclub.com | archer123 | ARCHER | Isabella Lewis | Staten Island | Great Kills High School | 2023-05-30 |
| archer8@archeryclub.com | archer123 | ARCHER | Benjamin Walker | Brooklyn | Midwood High School | 2022-11-15 |
| archer9@archeryclub.com | archer123 | ARCHER | Charlotte Hall | Queens | Jamaica High School | 2023-06-18 |
| archer10@archeryclub.com | archer123 | ARCHER | Lucas Young | Manhattan | Lincoln Center Institute | 2023-07-25 |

## Profile Data Features

Each user has a comprehensive profile including:
- **Personal Information**: Full name, date of birth, gender, contact details
- **Address Information**: Home address, city, postal code
- **School Information**: School name, address, and head administrator (for students)
- **Health Information**: Height, weight, blood type
- **Emergency Contact**: Contact person details and relationship
- **Club Information**: Date joined and membership details

## Usage Notes

- **User Creation**: All passwords follow the pattern: `{role}123` (e.g., admin123, coach123, archer123)
- **Profile Creation**: Comprehensive profiles are automatically created for all users
- **Duplicate Prevention**: The seed service checks for existing accounts and profiles, won't create duplicates
- **Data Verification**: All accounts and profiles have been tested and verified to work with the authentication and profile systems

## API Testing

You can test these accounts and profiles using:

### Authentication Testing
1. Login endpoint: `POST http://localhost:3000/auth/login`
2. Comprehensive user test: `npx ts-node -r tsconfig-paths/register src/scripts/test-all-users.ts`

### Profile Testing
1. Profile endpoints: `GET http://localhost:3000/profiles/me` (with Bearer token)
2. Profile test script: `npx ts-node -r tsconfig-paths/register src/scripts/test-profiles.ts`
3. All profiles endpoint: `GET http://localhost:3000/profiles` (admin only)

### Sample Profile API Usage
```bash
# 1. Login to get token
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"archer1@archeryclub.com","password":"archer123"}'

# 2. Get user's profile (replace TOKEN with actual token)
curl -X GET http://localhost:3000/profiles/me \
  -H "Authorization: Bearer TOKEN"
```

## Database Schema

The system includes:
- **Users Table**: Authentication and role information
- **Profiles Table**: Comprehensive personal information
- **Relationships**: One-to-one relationship between users and profiles
- **Constraints**: Foreign key constraints and unique constraints for data integrity

## Security Note

⚠️ **These are development/testing credentials only!** 
- Do not use these passwords in production
- Change default passwords before deploying to any environment
- Consider implementing password complexity requirements for production use
- Profile data contains realistic but fictional information for testing purposes