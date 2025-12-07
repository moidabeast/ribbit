# ribbit   Anonymous Reddit Style Discussion Platform

## Overview
Ribbit is an anonymous discussion platform themed around frogs and ponds, featuring a modern minimalist UI with bright frog green and lime tones. Users can create ponds (communities), post lilies (content), and engage through ribbit discussions.

## Core Features

### Anonymous User System
- Auto-generate usernames in format "Frog_####" (e.g., Frog_1234)
- Allow users to edit their username with validation requirements and time restrictions
- Username validation: must contain "frog", "toad", or "tadpole" (case-insensitive)
- Display error message "Username must include frog, toad, or tadpole." when validation fails
- Live username uniqueness validation: check if username is already taken while typing
- Display error message "Username already taken" when username is in use by another user
- Username change restriction: users can only change their username once every 24 hours
- Display error message "You can only change your username once every 24 hours." when attempting to change before cooldown expires
- Show validation errors in friendly red accent below input field
- Trigger validation on both input change (inline feedback) and form submit
- Prevent saving when validation fails (invalid format, username taken, or cooldown active)
- Store user identity in localStorage (no registration required)
- No persistent user accounts or authentication
- Anonymous callers automatically receive lightweight session identity with full user-level permissions

### Froggy Phrase System
- Allow users to save and restore their user settings using a seed phrase system
- Froggy Phrase must contain at least 5 words for validation
- Display inline error "Froggy Phrase must contain at least five words" when validation fails
- When valid phrase is entered, save user settings locally and enable session restoration
- Store phrase securely on client side only, not transmitted to backend or other users
- Enable users to restore their settings (username, preferences) using the same phrase
- Integrate phrase management into UserSettingsPage

### Username-Based Avatar System
- Avatar storage and retrieval based on username mapping instead of user principal
- Avatars stored as `username → ExternalBlob` mapping in backend
- No authorization checks or role requirements for avatar upload and retrieval to maintain anonymity
- Avatar persistence tied to username, allowing recovery through Froggy Phrase or session cookies
- Username-based avatar storage ensures avatars display correctly when users restore their username
- Independent from user roles or principals to ensure complete anonymity
- **Centered Avatar Layout**: User Settings → Avatar section displays centered layout with circular avatar preview, status text ("No avatar uploaded" / "Current avatar"), green progress bar during upload, and upload button styled with frog-green color theme

### Home Page
- Display feed of trending lilies across all ponds
- Sorting options: Trending, New
- Header with frog face logo (2 rem × 2 rem) and lowercase "ribbit" wordmark
- **Static Header Avatar**: Header avatar remains completely static without any hover animation effects
- Buttons for "Start a Pond" and "Create Lily"
- Navigation links: Home, All Ponds, Start a Pond, Create Lily, User Settings
- Lily card layout: view count and reply count displayed at the bottom-left corner of each lily card, positioned to the right of the likes/dislikes (🪷 and 💧) icons
- Likes and dislikes section (🪷 and 💧 counts) positioned on the left side of the card
- Display pond's circular avatar image on every lily card
- **Inline Tag Display**: User-created tag links appear inside the same `<h3>` element as each lily's title, at the end of the title text, styled with green accent color and clickable functionality

### Header and Search
- Desktop search form should not have `margin-block-end` CSS property for proper alignment
- Mobile layout includes a search icon positioned to the left of the green "+" button
- Mobile search icon opens or focuses the search field when tapped
- Mobile search icon maintains consistent styling with the rest of the header

### About Page
- Accessible via URL `/about`
- Include information about Ribbit's concept, community guidelines, and credits
- Display frog-face_1f438.png logo and lowercase "ribbit" branding in page header
- Style consistently with pond-themed design using soft green/yellow palette and rounded cards
- Maintain responsive design and clean typography matching the rest of the application

### Ponds (Communities)
- Accessible via URL `/pond/[name]`
- Display pond title and pond's circular profile picture on the pond title/description card at the top of the pond page
- Pond title/description card displays only the pond title and circular profile picture with no textual description
- Preserve layout balance and spacing within the pond page after removing the description
- Show lilies list with filters: New
- "Join Pond" / "Dive In" buttons for user engagement
- Allow users to create new ponds with required image upload and profile image upload
- Pond creation requires image upload with validation error "Please upload an image to represent your pond." when missing
- Pond creation requires profile image upload for circular pond profile picture
- **Pond creation requires Froggy Phrase**: creators must provide a Froggy Phrase with at least 5 words during pond creation
- Display validation error "Froggy Phrase must contain at least five words" when phrase doesn't meet requirements
- **Pond navigation tabs**: "Feed" and "About" tabs similar to Reddit's layout for switching between pond content and pond information
- **No yellow pond name tags on Pond View Page**: yellow tag elements and separator dots must not be displayed on the pond view page, while remaining visible on homepage and other pages
- **Lily avatar display in Pond View**: each lily card in Pond View displays the avatar of the user who created that lily, not the pond's avatar
- **Inline Tag Display in Pond View**: User-created tag links appear inside the same `<h3>` element as each lily's title in Pond View, at the end of the title text, styled with green accent color and clickable functionality
- Use username-based avatar fetching logic to retrieve and display the correct user avatar for each lily

### Pond About Page
- Dedicated About page for each pond accessible via `/pond/[name]/about`
- Display pond name and circular profile picture at the top
- Show pond description with title and description text formatting and spacing that exactly match the Feed layout for visual consistency
- Display creation date and member count
- Include visibility status (Public/Private if applicable)
- **About This Pond section**: detailed pond information and description with heading text "About This Pond"
- **Pond Rules section**: community guidelines and rules specific to the pond
- **Moderators section**: display pond moderators publicly with usernames
- "View all moderators" button leading to a comprehensive moderators list
- Match soft pond-themed visual style with consistent colors, spacing, and typography
- Responsive design maintaining app's aesthetic across all screen sizes
- Navigation integration with pond's main page through tabbed interface
- **Display pond label as "pond/[pondname]"** instead of "p/[pondname]"

### Tag Pages
- Accessible via URL `/tag/[tag]` route displaying all Lilies associated with the given tag
- Display tag name prominently at the top of the page with pond-themed styling
- Display pond's circular avatar at the top of the tag header instead of hashtag symbol
- Show list of all Lilies that have the specified tag
- Sorting options: newest, most viewed, most replied (Float Score removed)
- Automatic redirection for merged tags to their canonical tag pages
- Match visual styling and layout with existing Lily and Pond pages using pond-themed design
- Maintain consistent card layout for Lily display with proper spacing and alignment
- Include tag-specific metadata such as total Lily count for the tag
- Responsive design maintaining app's aesthetic across all screen sizes
- View count and reply count displayed at the bottom-left corner of each lily card, positioned to the right of the likes/dislikes icons

### Pond Profile Pictures
- Each pond has a circular profile picture displayed beside the pond name
- Profile pictures shown in all relevant views: All Ponds listings, pond pages
- Consistent circular cropping with slight border matching app theme
- Responsive scaling across screen sizes
- "Start a Pond" form requires profile image upload with circular preview before submission
- Profile image preview displays circular masking during pond creation
- **Uniform pond avatar sizing**: pond avatars displayed in Feed pages, About pages, and Tag View pages use the same consistent circular size for visual uniformity

### Pond Membership
- Users can join and leave ponds through backend operations
- Joining a pond adds the user to the pond's members list and increments member count
- Leaving a pond removes the user from the pond's members list and decrements member count
- User's joined ponds are tracked in their profile for easy access
- Both anonymous and session-based users can join and leave ponds
- Membership changes are persisted in both pond and user profile data
- Display "Join" and "Leave" buttons on pond cards and pond detail pages
- Buttons dynamically update based on user's current membership status
- Real-time updates to membership counts and joined status across the UI
- User profiles display a list of joined ponds for easy navigation
- **Leave Pond confirmation**: display "Leave Pond" button next to each pond name in the list of joined ponds
- **Leave Pond dialog**: show "Are you sure?" confirmation dialog before allowing user to leave a pond

### Pond Administration System
- **Pond creators automatically receive admin rights** with full administrative permissions
- **Admin permissions include**:
  - Edit pond settings (title, description, rules, avatar, visibility)
  - Add or remove moderators
  - Delete Lilies or Ribbits within their pond
  - Ban or remove members from the pond
  - Manage pond-specific rules
- **Retroactive admin assignment**: existing pond creators automatically receive admin rights for consistency
- Admin status is separate from and superior to moderator status
- Admin interface accessible through pond management dashboard
- Admin actions are logged and tracked for accountability

### Pond Moderation System
- Each pond has designated moderators with special permissions
- Pond creator automatically becomes the first moderator and admin
- Moderators can manage pond rules, description, and community guidelines
- Moderator list is publicly visible on pond About page
- "View all moderators" functionality displays comprehensive moderator list
- Moderator usernames displayed with appropriate styling and badges
- Admins can add or remove moderators through admin interface

### Lilies and Content
- Support three lily types: text, image, link
- Each lily includes: title, optional image, optional link, text body, anonymous username, timestamp
- Ribbits system for each lily
- Pond selection via dropdown when creating lilies
- Like (🪷) and dislike (💧) reactions for each lily
- Display actual ribbit reply count on lily cards with speech bubble icon
- Display view count on lily cards with eye icon
- Display like and dislike counts on lily cards with respective emojis
- Format large counts with shortened notation (e.g., 1.2k instead of 1200) for view, reply, like, and dislike counts
- View count and reply count positioned at the bottom-left corner of lily cards, to the right of likes and dislikes icons
- Display user avatar (creator of the lily) on lily cards in Pond View using username-based avatar fetching
- **Inline Tag Display**: User-created tag links appear inside the same `<h3>` element as each lily's title, at the end of the title text, styled with green accent color and clickable functionality, removing old separate tag display

### Lily Creation Restrictions
- Creating a lily requires the user to be a member of the specified pond
- Display error message "You must be a member of this pond to post a Lily." when attempting to create a lily in a pond the user hasn't joined
- Validate pond membership before allowing lily creation
- Keep all other lily creation validations unchanged

### Lily Reactions
- Each lily card displays like (🪷) and dislike (💧) reaction buttons positioned on the left side
- Reaction buttons aligned horizontally with counts displayed beside each emoji
- Users can like or dislike each lily (one reaction per user per lily)
- Toggle functionality for selecting/unselecting reactions
- Maintain frog-green theming and hover animations consistent with existing styles
- Live count updates when reactions are added/removed
- Use compact number formatting matching replies and views display

### Lily Card Tag Display Control
- **PondPage layout modification**: PondPage.tsx must be edited to prevent rendering of yellow pond name tag elements and separator dots
- **Remove tag rendering from Pond View**: modify PondPage layout to not render or pass any props that cause pond name tag and separator dot elements to appear
- **React element exclusion**: ensure React does not render yellow tag elements or separator dots on Pond View Page
- **Preserve tags on other pages**: yellow tags and separator dots remain visible on Homepage and Tag View Page as before
- **Consistent tag behavior**: ensure tag visibility control works correctly across all page contexts

### Threaded Ribbit System
- Support nested replies to individual ribbits
- Display threaded replies with visual indentation per level
- Use soft borders and spacing matching the pond-green theme
- Maintain clear visual hierarchy for threading depth
- Each ribbit can receive replies, creating a tree structure

### Ribbit Interactions
- Each ribbit displays a horizontal "Reply" and "React" bar underneath
- "Reply" button allows users to respond to specific ribbits
- "React" button toggles an emoji tray with reactions: 👍 ❤️ 😂 😐 🔥 🎉
- Emoji tray styled with soft frog-green theme matching the app design
- Click-to-toggle behavior for emoji reactions
- Users can select one emoji per ribbit, tapping again removes their reaction
- Display emoji counts inline below each ribbit
- Live count updates when reactions are added/removed

### Emoji Reactions
- Emoji reactions available only for ribbits: 👍 ❤️ 😂 😐 🔥 🎉
- One reaction per user per ribbit (can select/unselect)
- Display emoji counts and user's selected reaction
- Smooth hover animations with frog-green theme styling
- Toggle functionality for selecting/unselecting reactions
- Live count updates when reactions are added/removed

### Lily View Page Layout
- Individual lily view page must match the homepage card layout style exactly
- Use identical alignment, spacing, and visual treatment for the lily container
- Maintain consistent card-based design with proper padding and borders
- Display pond name, username, and timestamp at the top of each lily view in soft pond theme styling
- Display view count and reply count at the bottom-left corner, positioned to the right of like and dislike counts
- Display like count and dislike count on the left side of the lily view
- Include like (🪷) and dislike (💧) reaction buttons positioned on the left side
- Preserve the ribbits (comments) section below the lily card layout
- Keep current ribbit structure and interactions intact
- **Inline Tag Display in Post View**: User-created tag links appear inside the same `<h3>` element as the lily's title, positioned to the right of the title text within the same heading element, styled with green accent color and clickable functionality

### All Ponds Page
- Display circular pond profile picture beside pond name in All Ponds listings
- Maintain consistent styling and responsive behavior for pond profile pictures
- **Display pond description below each pond name** instead of member/lily count summary
- Remove old "{memberCount} frogs on {lilyCount} lil/y/ies" format for cleaner description layout

### Image Display and Lightbox
- For image lilies, use 4:3 aspect ratio for all lily image containers throughout the app
- Enforce consistent 4:3 dimensions across all lily displays (homepage, pond page, lily page)
- For images that don't naturally fit 4:3 format, apply blurred backdrop effect
- Generate blurred, stretched background from the same image with Gaussian blur (20-40px)
- Match background's dominant colors
- Keep original image centered and crisp above blurred layer
- Remove fade effects from lily images
- Implement Reddit-style lightbox modal for full-size image viewing
- Dark overlay background with click-to-close functionality
- Center full-size image in lightbox with proper scaling

### Search and Discovery
- Search functionality across lilies and ponds
- All Ponds page listing available communities
- Trending algorithm based on ribbit activity and recency

## Backend Data Storage
- **Ponds**: name, title, description, pond image URL, profileImage URL, creation timestamp, member count, members list (array of Principal), moderators list (array of Principal), admin (Principal), rules (array of Text), visibility status, lilyCount (Nat)
- **Posts**: title, content, image URL, external link, pond association, anonymous username, timestamp, view count, like count, dislike count
- **Ribbits**: content, post association, parent ribbit ID (for threading), anonymous username, timestamp
- **Emoji Reactions**: user emoji reactions to ribbits only with emoji type and user association
- **Lily Reactions**: user like/dislike reactions to lilies with reaction type and user association
- **Username Registry**: track active usernames to prevent duplicates and enforce cooldown periods
- **Username Change History**: track username change timestamps per user to enforce 24-hour cooldown
- **UserProfile**: user preferences and settings, joinedPonds list (array of Text)
- **AccessControlState**: persistent storage of user roles that maintains assigned roles correctly across sessions and canister upgrades
- **Username-Based Avatars**: mapping of username to ExternalBlob for avatar storage independent of user principals

## Backend Operations
- Create, read, and list ponds with image storage, profile image storage, and moderator management
- **Pond creation with Froggy Phrase validation**: validate that provided Froggy Phrase contains at least 5 words before allowing pond creation
- **Pond creation with automatic membership and admin assignment**: when a pond is created, automatically add the creator's Principal to the pond's members list, set creator as admin, increment memberCount by one, and add the pond name to the creator's joinedPonds list in their UserProfile
- **Retroactive admin assignment**: update existing ponds to assign admin rights to their original creators
- Create, read, and list posts with sorting (trending, new)
- **Lily creation validation**: verify user is a member of the specified pond before allowing lily creation
- Reject lily creation with error "You must be a member of this pond to post a Lily." if user is not a pond member
- **Admin operations**: provide functions for admins to edit pond settings, manage moderators, delete content, ban members, and manage pond rules
- **Admin authorization checks**: verify admin status before allowing administrative operations
- Track and increment view counts for posts when accessed
- Handle lily like/dislike reactions (add, remove, get counts)
- Create, read, and list ribbits for posts with threading support
- Handle threaded ribbit replies with parent-child relationships
- Handle emoji reactions for ribbits only (add, remove, get counts)
- Search functionality across posts and ponds
- Rate limiting for post and ribbit creation
- Provide ribbit count, view count, like count, and dislike count for each lily/post for display on lily cards
- Store and serve pond images and profile images with consistent aspect ratio handling
- Check username availability in real-time for uniqueness validation
- Register and release usernames to maintain unique username registry
- Enforce username change cooldown by tracking last change timestamp per user
- Validate username change requests against 24-hour restriction
- Initialize new Pond objects with empty members list, profileImage field, empty moderators list, admin field, empty rules array, and lilyCount set to 0
- Initialize new UserProfile objects with empty joinedPonds list
- Ensure data persistence and migration logic includes members, joinedPonds, profileImage, moderators, admin, rules fields, and lilyCount
- **Join pond**: add user Principal to pond's members list, increment memberCount, add pond name to user's joinedPonds
- **Leave pond**: remove user Principal from pond's members list, decrement memberCount, remove pond name from user's joinedPonds
- **Get joined ponds**: query function to retrieve list of ponds the current user has joined
- **Check membership status**: query function to determine if current user is a member of a specific pond
- **Check admin status**: query function to determine if current user is the admin of a specific pond
- **Get pond moderators**: query function to retrieve list of moderators for a specific pond
- **Manage pond rules**: add, edit, and remove pond rules (restricted to admins)
- **Get pond about information**: retrieve pond creation date, member count, visibility status, rules, moderator list, admin information
- **Get pond lily count**: query function to retrieve the total number of lilies posted in a specific pond
- **Update pond lily count**: increment lilyCount when new lilies are created in the pond
- Persist membership changes in both pond and user profile data structures
- Synchronize pond membership data between ponds and user profiles to maintain consistency
- **Username-based avatar operations**:
  - `saveAvatarByUsername(username: Text, avatar: Storage.ExternalBlob)`: save avatar blob keyed by username
  - `getUserAvatarByUsername(username: Text)`: fetch avatar directly from username-based avatar map
  - No authorization checks or role requirements for avatar upload and retrieval
  - Avatar storage and retrieval independent of user principals or roles

## Backend Authorization
- Anonymous callers automatically receive lightweight session identity with full user-level permissions
- Anonymous users can create lilies, ribbits, and react without manual initialization or role assignment
- All create, react, and reply functions check for permissions inclusive of anonymous sessions
- Existing access control for authenticated users and admins remains intact
- Both anonymous and session-based users can join and leave ponds with proper authorization
- Lily creation requires pond membership validation in addition to existing permissions
- Pond moderation functions restricted to designated moderators
- **Administrative functions restricted to pond admins**: only pond admins can perform administrative operations
- **Admin permission validation**: verify admin status before allowing pond settings changes, moderator management, content deletion, member banning, and rule management
- **Persistent and automatic user role re-initialization system**: ensures non-anonymous principals are always recognized as valid `#user`s on every interaction
- **Enhanced AccessControl.initialize**: automatically assigns `#user` role to any non-anonymous principal not found in `userRoles` and persists the assignment
- **Enhanced getUserRole**: automatically assigns and persists `#user` role for non-anonymous principals not found in the system
- **Enhanced ensureUserRole**: re-invokes `AccessControl.initialize` for any caller still marked as guest, restoring user privileges automatically after canister resets or state loss
- **Persistent role assignment across canister upgrades**: `AccessControlState` maintains assigned roles correctly across sessions and canister upgrades
- **Automatic user role restoration**: all user-permissioned operations (joining ponds, creating ponds, saving profiles) automatically trigger role restoration for non-anonymous principals
- **Verification guarantee**: user role restoration allows actions like joining ponds and saving profiles to succeed again for all regular users after any system reset
- **Avatar operations bypass authorization**: username-based avatar upload and retrieval require no authorization checks to maintain complete anonymity

## UI Requirements
- Bright frog green and lime color scheme with updated palette:
  - Primary color: bright frog green (#7ac74f)
  - Secondary color: soft lime yellow (#d0f66b)
  - Accent color: darker leaf green (#4e944f)
- Background and UI gradients adjusted to complement the refreshed palette
- Minimalist layout with subtle pond/frog aesthetics
- Use frog-face_1f438.png for both header logo and favicon at 2 rem × 2 rem size
- Logo wordmark displayed as lowercase "ribbit" styled to harmonize with updated theme colors
- Mobile-responsive design
- Lazy-loading for images
- Clean typography and spacing
- English language content throughout the application
- Balanced card layout with view count and reply count at bottom-left corner, positioned to the right of likes/dislikes icons
- Consistent spacing and alignment across all screen sizes
- 4:3 aspect ratio for all lily image containers with responsive behavior
- Circular pond profile pictures with consistent styling, smooth circular cropping, slight border matching app theme, and responsive scaling
- Tabbed navigation interface for pond pages (Feed/About tabs)
- Pond About page styling consistent with app's soft pond-themed design
- Moderator display with appropriate badges and styling
- **Admin interface styling**: clear visual distinction for admin controls and permissions with appropriate badges and styling
- Responsive pond About page layout maintaining aesthetic across screen sizes
- **Froggy Phrase input validation**: display validation errors in friendly red accent below input field with proper error messaging
- **Leave Pond confirmation dialog**: styled consistently with app theme, clear "Are you sure?" messaging with appropriate action buttons
- **Pond listing description display**: show pond description below pond names instead of member/lily count summary
- **Uniform pond avatar sizing**: ensure pond avatars displayed across Feed pages, About pages, and Tag View pages maintain the same consistent circular size for visual uniformity across all pond-related views
- **No yellow tag elements on Pond View Page**: yellow tag elements and separator dots must be completely hidden on Pond View Pages while remaining visible on Homepage and Tag View pages
- **User avatar display in Pond View**: lily cards in Pond View show the avatar of the user who created each lily using username-based avatar fetching
- **Counter positioning**: view count and reply count positioned at bottom-left corner of lily cards, to the right of likes/dislikes icons with consistent frog-green styling
- **Subtle Light Button Hover Effects**: light and white buttons such as "Start a Pond", "Leave Pond", "Choose Avatar", "All Ponds", "Show My Phrase", and similar light/whitish buttons use `filter: brightness(0.95)` on hover for a subtle darkening effect with smooth transition (150-200ms) for polished modern feel aligned with frog-green theme
- **Centered Avatar Layout**: User Settings → Avatar section displays centered layout with circular avatar preview, status text, green progress bar during upload, and upload button styled with frog-green color theme
- **Static Header Avatar**: Header avatar remains completely static without any hover animation effects
- **Inline Tag Display**: User-created tag links appear inside the same `<h3>` element as each lily's title, at the end of the title text, styled with green accent color and clickable functionality, removing old separate tag display
- **Post View Inline Tag Layout**: In Post View, user-created tag links appear inside the same `<h3>` element as the lily's title, positioned to the right of the title text within the same heading element, styled with green accent color and clickable functionality
