# Profile Migration Summary

## Migration: UpdateProfilesTableStructure1727210000000

This migration updates the profiles table structure with comprehensive personal information fields.

## Database Changes

### Table Structure Changes
- **Renamed**: `userId` → `user_id` (snake_case naming convention)
- **Removed**: All old archery-specific fields
- **Added**: 21 new comprehensive profile fields

### New Fields Added
1. **Personal Info**: `first_name`, `last_name`, `dob`, `gender`, `phone`, `address`, `city`, `postal_code`
2. **School Info**: `school_name`, `school_address`, `school_head`
3. **Health Info**: `height_cm`, `weight_kg`, `blood_type`
4. **Emergency Contact**: `emergency_contact`, `contact_address`, `contact_phone`, `contact_email`, `contact_relation`
5. **Club Info**: `date_joined`
6. **System Fields**: `date_created`, `date_updated`

### Database Features
- **Auto-update trigger** for `date_updated` field
- **Unique constraint** on `user_id`
- **Foreign key constraint** with CASCADE operations
- **Index** on `user_id` for performance

## Code Changes

### 1. Profile Entity (`profile.entity.ts`)
- ✅ Updated with all new fields
- ✅ Proper column mappings with snake_case database names
- ✅ Correct TypeORM decorators and types
- ✅ Updated Swagger documentation

### 2. DTOs Updated
- ✅ `CreateProfileDto` - New validation rules and field mappings
- ✅ `UpdateProfileDto` - Inherits from CreateProfileDto (PartialType)
- ✅ `ProfileResponseDto` - Constructor updated for new fields

### 3. Service Layer
- ✅ No changes needed - uses DTOs and entity directly
- ✅ Authorization logic remains the same

### 4. Controller
- ✅ No changes needed - uses DTOs for request/response mapping

### 5. Documentation
- ✅ Updated README with new field structure
- ✅ Organized fields by category (Personal, School, Health, etc.)
- ✅ Updated API examples

## Migration Steps

### To Apply the Migration:
```bash
cd my-archers-api
npm run migration:run
```

### To Rollback (if needed):
```bash
npm run migration:revert
```

## Important Notes

### Data Loss Warning
⚠️ **This migration will DROP existing profile data** as it removes all old columns and adds new ones. 

### Production Considerations
For production deployments:
1. **Backup existing data** before running migration
2. Consider creating a **data migration script** to preserve important data
3. **Test thoroughly** in staging environment first

### Field Mapping Changes
| Old Field | New Field | Notes |
|-----------|-----------|-------|
| firstName | first_name | Snake case naming |
| lastName | last_name | Snake case naming |
| dateOfBirth | dob | Shortened name |
| phoneNumber | phone | Simplified name |
| postalCode | postal_code | Snake case naming |
| createdAt | date_created | Snake case naming |
| updatedAt | date_updated | Snake case naming |
| userId | user_id | Snake case naming |

### New Validation Rules
- Email validation for `contactEmail`
- Number validation for `heightCm` and `weightKg`
- Date string validation for `dob` and `dateJoined`

## Testing

After migration, test:
1. ✅ Profile creation with new fields
2. ✅ Profile updates
3. ✅ Profile retrieval
4. ✅ User-profile relationship
5. ✅ Authorization rules
6. ✅ Swagger documentation

## API Endpoints Remain the Same
All existing API endpoints continue to work:
- `POST /profiles`
- `GET /profiles/me`
- `PATCH /profiles/me`
- etc.

Only the request/response payloads have changed to reflect the new field structure.