# Profiles API Documentation

## Overview
The Profiles API provides comprehensive personal information management for users in the Archery Club system. Each user can have one profile with detailed personal, contact, school, health, and emergency contact information.

## Entity Relationship
- **1:1 relationship** between User and Profile
- Each user can have only one profile
- Profile is linked to User via `user_id` foreign key

## Authorization Rules
- **Users**: Can create, read, update, and delete their own profile only
- **Admins**: Can perform all operations on any profile

## API Endpoints

### Authentication
All endpoints require JWT authentication via `Authorization: Bearer <token>` header.

### Create Profile
```
POST /profiles
```
Creates a new profile for the authenticated user.

**Authorization**: Any authenticated user (for their own profile)

**Request Body**:
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "suffix": "Jr.",
  "dob": "1990-01-15",
  "gender": "Male",
  "phone": "+1234567890",
  "address": "123 Main St, Apt 4B",
  "city": "New York",
  "postalCode": "10001",
  "schoolName": "University of New York",
  "schoolAddress": "456 University Ave, New York, NY 10001",
  "schoolHead": "Dr. Jane Smith",
  "heightCm": 175,
  "weightKg": 70.5,
  "bloodType": "O+",
  "emergencyContact": "Jane Doe",
  "contactAddress": "789 Contact St, New York, NY 10002",
  "contactPhone": "+1987654321",
  "contactEmail": "emergency@example.com",
  "contactRelation": "Mother",
  "dateJoined": "2023-01-15"
}
```

**Response**: `201 Created`
```json
{
  "id": "profile-uuid",
  "userId": "user-uuid",
  "firstName": "John",
  "lastName": "Doe",
  // ... all profile fields
  "dateCreated": "2023-09-25T10:00:00Z",
  "dateUpdated": "2023-09-25T10:00:00Z"
}
```

### Get All Profiles (Admin Only)
```
GET /profiles
```
Retrieves all profiles in the system.

**Authorization**: Admin only

**Response**: `200 OK`
```json
[
  {
    "id": "profile-uuid",
    "firstName": "John",
    "lastName": "Doe",
    // ... profile data
  }
]
```

### Get Current User's Profile
```
GET /profiles/me
```
Retrieves the authenticated user's profile.

**Authorization**: Any authenticated user

**Response**: `200 OK` - Profile data

### Get Profile by ID (Admin Only)
```
GET /profiles/:id
```
Retrieves a specific profile by ID.

**Authorization**: Admin only

**Response**: `200 OK` - Profile data

### Get Profile by User ID
```
GET /profiles/user/:userId
```
Retrieves a profile by user ID.

**Authorization**: 
- Users can access their own profile
- Admins can access any profile

**Response**: `200 OK` - Profile data

### Update Current User's Profile
```
PATCH /profiles/me
```
Updates the authenticated user's profile.

**Authorization**: Any authenticated user (for their own profile)

**Request Body**: Partial profile data (any fields to update)

**Response**: `200 OK` - Updated profile data

### Update Profile by ID
```
PATCH /profiles/:id
```
Updates a profile by ID.

**Authorization**: 
- Users can update their own profile
- Admins can update any profile

**Request Body**: Partial profile data

**Response**: `200 OK` - Updated profile data

### Update Profile by User ID
```
PATCH /profiles/user/:userId
```
Updates a profile by user ID.

**Authorization**: 
- Users can update their own profile
- Admins can update any profile

**Request Body**: Partial profile data

**Response**: `200 OK` - Updated profile data

### Delete Profile by ID
```
DELETE /profiles/:id
```
Deletes a profile by ID.

**Authorization**: 
- Users can delete their own profile
- Admins can delete any profile

**Response**: `200 OK`
```json
{
  "message": "Profile deleted successfully"
}
```

### Delete Profile by User ID
```
DELETE /profiles/user/:userId
```
Deletes a profile by user ID.

**Authorization**: 
- Users can delete their own profile
- Admins can delete any profile

**Response**: `200 OK`
```json
{
  "message": "Profile deleted successfully"
}
```

## Profile Fields

### Personal Information
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| firstName | string | No | First name |
| lastName | string | No | Last name |
| suffix | string | No | Name suffix (Jr., Sr., III, etc.) |
| dob | date | No | Date of birth (YYYY-MM-DD) |
| gender | string | No | Gender |
| phone | string | No | Phone number |
| address | text | No | Full address |
| city | string | No | City |
| postalCode | string | No | Postal/ZIP code |

### School Information
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| schoolName | string | No | Name of school/institution |
| schoolAddress | text | No | School address |
| schoolHead | string | No | School head/principal name |

### Health Information
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| heightCm | integer | No | Height in centimeters |
| weightKg | decimal(5,2) | No | Weight in kilograms |
| bloodType | string(10) | No | Blood type (e.g., O+, A-, AB+) |

### Emergency Contact
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| emergencyContact | string | No | Emergency contact name |
| contactAddress | text | No | Emergency contact address |
| contactPhone | string | No | Emergency contact phone |
| contactEmail | string | No | Emergency contact email |
| contactRelation | string | No | Relationship to emergency contact |

### Club Information
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| dateJoined | date | No | Date joined the club |

### System Fields
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | uuid | Yes | Profile unique identifier (PK) |
| userId | uuid | Yes | Associated user ID (FK, unique) |
| dateCreated | timestamp | Yes | Profile creation timestamp |
| dateUpdated | timestamp | Yes | Last update timestamp |

## Error Responses

- `400 Bad Request` - Validation errors
- `401 Unauthorized` - Missing or invalid JWT token
- `403 Forbidden` - Insufficient permissions
- `404 Not Found` - Profile not found
- `409 Conflict` - Profile already exists for user (on creation)

## Database Migration

Run the following migration to create the profiles table:
```bash
npm run migration:run
```

The migration creates:
- `profiles` table with all fields
- Foreign key constraint to `users` table
- Index on `userId` for performance
- Cascade delete when user is deleted