Plan for WHIZZ BET TIPS App:

1.  **App Structure**:
    *   Create a mobile application named "WHIZZ BET TIPS".
    *   Implement the following tabs: Home, Group Chat, Sure Bets, Sign In, Sign Up, Admin Settings.
    *   Sign In/Sign Up options should be on the upper-right side of the app.

2.  **User Authentication (Sign Up/Sign In)**:
    *   **Sign Up**:
        *   Users sign up using their Safaricom phone number.
        *   During sign-up, users will create a password for future logins.
        *   Before a user can proceed to sign up with their number, the app should display a payment prompt: "pay first to recieve the code ,for you to sign in through the app ,199 ksh payment made to 0725118514".
        *   Upon successful payment confirmation (mechanism to be determined, potentially manual admin confirmation or automated webhook if possible), the system should automatically generate a unique 6-character alphanumeric code (mix of letters and numbers) via an AI function.
        *   This generated code should be sent via SMS to the user's Safaricom number.
        *   The user then enters this code to complete their sign-up/verification.
    *   **Sign In**:
        *   Users sign in using their phone number and the password they created during sign-up.
        *   An initial verification step might be required, possibly re-prompting for the AI-generated code or a simplified version if payment is only for initial sign-up. (Clarification needed on whether code/payment is needed for every sign-in or just initial registration). Assuming code/payment is for initial registration for now.

3.  **Admin Features**:
    *   **Admin Access**:
        *   Admin settings should be password-protected with the password "marine@2026".
    *   **Code Generation**:
        *   An AI-powered function within the admin controller will generate the 6-character codes for user verification.
        *   Admin interface should display payment confirmations received from users.
        *   Admin interface should allow viewing of generated codes.
    *   **Sure Bets Management**:
        *   Admin will provide "sure bet" slips (game predictions/tips).
        *   Admin can manually delete any "sure bet" slip at any time.
        *   "Sure bet" tips should be automatically deleted from the app interface for users after 5 hours from the time they were posted by the admin.

4.  **Core App Features**:
    *   **Home Tab**: General app landing page.
    *   **Group Chat Tab**: Functionality for users to chat amongst themselves.
    *   **Sure Bets Tab**:
        *   Displays the "sure bet" slips provided by the admin.
        *   This tab should reflect the automatic 5-hour deletion policy.
        *   A profile picture with the text "sure bet tips" should be displayed here.
    *   **Meta AI Support**:
        *   Integrate a Meta AI chatbot to assist users with how to use the app.

5.  **Contact Information**:
    *   Display contact details clearly, likely in a dedicated section or the Home tab:
        *   Facebook: whizz ray
        *   Instagram: whizzray98
        *   Gmail: whizzray25@gmail.com

6.  **Technical Considerations**:
    *   **Database**: A database will likely be required to store user credentials, payment information, and "sure bets" data. Supabase is a potential candidate if backend logic involves database migrations or edge functions.
    *   **SMS Gateway**: Integration with Safaricom or a similar SMS gateway for sending verification codes.
    *   **Payment Gateway**: Integration with Safaricom for processing payments.
    *   **AI Integration**: For code generation and Meta AI support.
    *   **Image Generation**: The frontend engineer must use `generate_images_bulk` before writing any UI files.

**Next Steps**:
*   **Frontend Engineer**: To create the UI components for all tabs, authentication flows, display elements, and integrate generated images.
*   **Backend Engineer / Supabase Engineer**: To implement user authentication logic, password management, code generation/verification, payment processing integration, SMS sending, Sure Bets management (posting, deletion logic), Group Chat functionality, and Meta AI integration. If database persistence is heavily required, Supabase Engineer might be the primary choice.
*   **Validation**: After all development is complete, use `validate_build` to confirm functionality.