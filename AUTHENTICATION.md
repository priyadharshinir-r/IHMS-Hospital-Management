# IHMS Authentication System

## 🔐 Overview

The IHMS (Integrated Hospital Management System) now includes a comprehensive authentication system with role-based access control (RBAC) designed specifically for healthcare environments.

## 🎯 Key Features

### Authentication System
- **Secure Login & Registration** with form validation
- **Role-Based Access Control (RBAC)** with 11 distinct healthcare roles
- **Session Management** with localStorage persistence
- **Protected Routes** with automatic redirection
- **User Profile Management** with role-specific information

### Healthcare Roles & Permissions

#### Executive Level
- **MD_ADMIN** (Managing Director / Hospital Admin)
  - Full system access and oversight
  - Can manage all hospital operations
  - Access to audit logs and compliance

- **CEO_ADMIN** (CEO / Executive Admin)
  - Executive level access to all operations
  - Strategic oversight capabilities
  - Full reporting and analytics access

#### Medical Staff
- **DOCTOR** (Medical Doctor)
  - Patient care and medical records access
  - Emergency management capabilities
  - Medication safety and prescription management

- **NURSE** (Nursing Staff)
  - Patient care coordination
  - Emergency response participation
  - Medication administration oversight

- **PHARMACIST** (Pharmacy Staff)
  - Medication management and safety
  - Drug interaction monitoring
  - Pharmacy operations

- **LAB_TECHNICIAN** (Laboratory Technician)
  - Laboratory test management
  - Report generation and analysis
  - Quality control

- **EMERGENCY_STAFF** (Emergency Department)
  - Emergency triage and response
  - Ambulance coordination
  - Critical care management

#### Support Staff
- **RECEPTIONIST** (Front Desk)
  - Patient registration and appointments
  - Visitor management
  - Basic patient information access

- **BILLING_STAFF** (Finance)
  - Billing and insurance processing
  - Financial reporting
  - Payment management

#### Administrative
- **IT_ADMIN** (IT Administrator)
  - System administration
  - User management
  - Technical support

- **QUALITY_AUDITOR** (Quality Assurance)
  - Compliance monitoring
  - Audit trail access
  - Quality reporting

## 🚀 Getting Started

### Demo Accounts

The system includes pre-configured demo accounts for testing:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Managing Director | `md@apollohospital.com` | `any password` | Full Access |
| CEO | `ceo@apollohospital.com` | `any password` | Executive Access |
| Doctor | `doctor@apollohospital.com` | `any password` | Medical Access |
| Nurse | `nurse@apollohospital.com` | `any password` | Nursing Access |
| Pharmacist | `pharmacist@apollohospital.com` | `any password` | Pharmacy Access |
| Lab Technician | `lab@apollohospital.com` | `any password` | Laboratory Access |
| Receptionist | `reception@apollohospital.com` | `any password` | Front Desk Access |
| Billing Staff | `billing@apollohospital.com` | `any password` | Financial Access |
| Emergency Staff | `emergency@apollohospital.com` | `any password` | Emergency Access |
| IT Admin | `it@apollohospital.com` | `any password` | System Admin |
| Quality Auditor | `audit@apollohospital.com` | `any password` | Compliance Access |

### Access Routes

Based on user roles, different dashboard sections are accessible:

- **All Users**: Dashboard overview
- **Medical Staff**: Emergency management, medication safety, patient care
- **Administrative**: User management, system settings, audit logs
- **Support Staff**: Department-specific functionality

## 🔧 Technical Implementation

### Authentication Flow
1. **Login**: User credentials validated against mock database
2. **Session**: JWT-like session stored in localStorage
3. **Authorization**: Route-level permission checking
4. **UI Adaptation**: Dashboard content filtered by role

### Security Features
- **Password Strength Validation**: Real-time strength indicators
- **Form Validation**: Client-side and server-side validation
- **Protected Routes**: Automatic redirection for unauthorized access
- **Session Management**: Secure logout and session cleanup
- **Role Validation**: Server-side permission checking

### File Structure
```
src/
├── app/
│   ├── auth/
│   │   ├── login/page.tsx          # Login page
│   │   └── register/page.tsx       # Registration page
│   ├── unauthorized/page.tsx       # Access denied page
│   └── page.tsx                    # Protected dashboard
├── components/
│   ├── auth/
│   │   └── ProtectedRoute.tsx      # Route protection wrapper
│   └── dashboard/
│       └── DashboardLayout.tsx     # Updated with user info
├── contexts/
│   └── AuthContext.tsx            # Authentication state management
├── types/
│   └── auth.ts                     # Authentication type definitions
└── utils/
    └── permissions.ts              # Role-based permissions
```

## 🎨 User Interface

### Login Page Features
- **Professional Healthcare Design**: Clean, trustworthy interface
- **Demo Account Quick Access**: One-click login for testing
- **Password Visibility Toggle**: Enhanced user experience
- **Remember Me**: Session persistence option
- **Error Handling**: Clear error messages and validation

### Registration Page Features
- **Role Selection**: Dropdown with role descriptions
- **Conditional Fields**: Department and license fields based on role
- **Password Strength Meter**: Real-time security feedback
- **Field Validation**: Comprehensive form validation
- **Professional Information**: Role-specific data collection

### Dashboard Integration
- **User Profile Display**: Name and role in header/sidebar
- **Dynamic Navigation**: Menu items filtered by permissions
- **Content Adaptation**: Dashboard sections shown based on role
- **Logout Functionality**: Secure sign-out with redirection

## 🔐 Security Considerations

### Current Implementation (Demo)
- Mock authentication for demonstration purposes
- Client-side session storage
- Role-based UI filtering
- Basic form validation

### Production Recommendations
- Implement JWT-based authentication
- Server-side session management
- Database integration for user management
- Enhanced password hashing (bcrypt)
- Multi-factor authentication (MFA)
- Audit logging for security events
- Rate limiting for login attempts
- HTTPS enforcement
- Regular security audits

## 🚀 Usage Examples

### Login Flow
1. Navigate to `/auth/login`
2. Use demo accounts or register a new user
3. Select appropriate role during registration
4. Access dashboard with role-specific permissions

### Role-Based Access
- **MD Admin**: Full access to all dashboard sections
- **Doctor**: Access to patient care, emergency management, medication safety
- **Nurse**: Patient care coordination and emergency response
- **Pharmacist**: Medication safety and pharmacy operations
- **Receptionist**: Patient registration and appointments

### Session Management
- Automatic session persistence
- Secure logout functionality
- Redirect to login on session expiry
- User profile display throughout application

## 📱 Responsive Design

- **Mobile-Friendly**: Responsive authentication pages
- **Tablet Support**: Optimized for tablet devices
- **Desktop Experience**: Full-featured desktop interface
- **Touch Interactions**: Touch-friendly buttons and forms

## 🔄 Integration Points

### Existing Dashboard Features
- **Emergency Management**: Role-based emergency access
- **Medication Safety**: Pharmacy and medical staff access
- **Audit & Compliance**: Administrative and auditor access
- **Operations Overview**: Management and medical staff access
- **Laboratory**: Lab technician and medical staff access

### Future Enhancements
- **Multi-Hospital Support**: Role-based hospital access
- **Department Management**: Granular department permissions
- **Time-Based Access**: Shift-based role activation
- **Temporary Roles**: Locum and contractor access
- **Audit Trails**: Comprehensive access logging

---

This authentication system provides a secure, role-based access control framework specifically designed for healthcare environments, ensuring that staff members have appropriate access to the tools and information they need while maintaining patient privacy and system security.