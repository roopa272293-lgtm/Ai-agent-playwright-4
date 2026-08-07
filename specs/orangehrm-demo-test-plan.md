# OrangeHRM Basic Operation Test Plan

## Application Overview

Test plan for basic operations on the OrangeHRM login page, including sign-in, validation, and sign-out.

## Test Scenarios

### 1. OrangeHRM Basic Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Login page renders core elements

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Open the OrangeHRM login URL
    - expect: The page loads successfully and shows the login form.
    - expect: The page title is OrangeHRM.
  2. Observe the login form
    - expect: The username field, password field, and login button are visible.
    - expect: The page displays the Forgot your password link.

#### 1.2. Successful login with valid credentials

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Enter the username Admin
    - expect: The username is accepted in the input field.
  2. Enter the password admin123
    - expect: The password is accepted in the input field.
  3. Click the Login button
    - expect: The user is redirected to the dashboard page.
    - expect: The dashboard page is displayed without authentication errors.

#### 1.3. Login validation for empty fields

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Open the login page in a fresh state
    - expect: All input fields are empty.
  2. Leave the username and password empty
    - expect: The form does not submit successfully.
    - expect: A validation message or required-field feedback is shown.

#### 1.4. Login validation for invalid credentials

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Enter an invalid username and password
    - expect: The login attempt is rejected.
  2. Verify the page remains on the login screen or shows an error message
    - expect: The user is not redirected to the dashboard.

#### 1.5. Forgot password link is available

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Locate the Forgot your password link on the login page
    - expect: The link is visible and clickable.
  2. Click the link
    - expect: The user is navigated to the password recovery flow or a relevant reset page.

#### 1.6. Successful logout after login

**File:** `tests/orangehrm-login-basic.spec.ts`

**Steps:**
  1. Log in with valid credentials
    - expect: The dashboard page is displayed.
  2. Click the Logout option from the user menu
    - expect: The user is signed out successfully.
  3. Verify the login page is shown again
    - expect: The login form is visible and the user is no longer authenticated.
