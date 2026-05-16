# Owl Social Media Application

A full-stack social media application inspired by modern microblogging platforms, built with a Spring Boot backend and a React frontend. The backend is the core of the project: it handles authentication, JWT security, user profiles, posts, replies, likes, follows, search, Google login, and Razorpay-based verification.

The frontend provides a themed Owl-branded user experience with light/dark modes, a responsive feed, post composer, profile views, search, auth screens, and media uploads.

## Highlights

- Spring Boot REST API with JWT-based security
- Google OAuth sign-in support
- Email/password authentication with BCrypt hashing
- Social features: posts, replies, retweets, likes, follows, search
- User profile management and profile editing
- Razorpay subscription flow for verification/premium status
- React frontend with Redux state management
- MUI + Tailwind UI with custom light/dark theme support
- Cloudinary-based media uploads from the frontend

## Tech Stack

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Security
- Spring Security OAuth2 Client
- JWT (`jjwt`)
- Spring Data JPA
- Hibernate
- Validation
- MySQL
- Lombok
- Razorpay Java SDK
- Google OAuth token verification
- CORS configuration
- BCrypt password encoding

### Frontend

- React 18
- React Router
- Redux
- Redux Thunk
- Axios
- Material UI
- Tailwind CSS
- Formik
- Yup
- `@react-oauth/google`
- `emoji-picker-react`
- Cloudinary upload integration

## Project Structure

```text
parrot/
├── backend spring boot/
│   ├── src/main/java/com/owl/
│   ├── src/main/resources/application.properties
│   └── pom.xml
└── frontend react/
    ├── src/
    ├── public/
    └── package.json
```

## Backend Overview

The backend is the main engine of the application. It exposes a secured REST API and keeps the platform state in MySQL.

### Core Backend Responsibilities

- User sign up and sign in
- Google OAuth login and JWT generation
- User profile fetching, update, search, and follow/unfollow flows
- Post creation, reply creation, retweeting, delete, and feed retrieval
- Like and unlike actions
- Razorpay subscription creation and payment callback handling
- JWT validation for protected routes

### Security and Auth Flow

- `Spring Security` protects `/api/**` routes
- `JwtTokenValidator` reads the `Authorization` header and authenticates requests
- `JwtProvider` generates and parses JWTs
- `BCryptPasswordEncoder` hashes local passwords
- Google login is validated server-side using Google ID token verification
- CORS is configured for local frontend hosts and deployed frontend domains
- Backend session management is stateless

### Backend Configuration

Important settings are in `backend spring boot/src/main/resources/application.properties`:

- Server port: `5454`
- Database: MySQL (`jdbc:mysql://localhost:3306/owl`)
- Google OAuth client ID and secret are read from environment variables
- Razorpay is disabled by default and can be enabled with configuration

## Backend APIs

All secured APIs below expect the `Authorization` header with a JWT unless noted otherwise.

### Authentication APIs

Base path: `/auth`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/signup` | Register a new user with email/password |
| `POST` | `/auth/signin` | Sign in with email/password and return JWT |
| `POST` | `/auth/signin/google` | Sign in with Google credential and return JWT |

### User APIs

Base path: `/api/users`

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/users/profile` | Fetch the logged-in user's profile |
| `GET` | `/api/users/{userId}` | Fetch a user by ID |
| `GET` | `/api/users/search?query=...` | Search users by query |
| `PUT` | `/api/users/update` | Update the logged-in user's profile |
| `PUT` | `/api/users/{userId}/follow` | Follow or update follow state for a user |

### Twit APIs

Base path: `/api/twits`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/twits/create` | Create a new post/twit |
| `POST` | `/api/twits/reply` | Reply to a twit |
| `PUT` | `/api/twits/{twitId}/retwit` | Retwit a post |
| `GET` | `/api/twits/{twitId}` | Fetch a single twit by ID |
| `DELETE` | `/api/twits/{twitId}` | Delete a twit |
| `GET` | `/api/twits/` | Fetch all twits for the feed |
| `GET` | `/api/twits/user/{userId}` | Fetch all posts by a user |
| `GET` | `/api/twits/user/{userId}/likes` | Fetch all posts liked by a user |

### Like APIs

Base path: `/api`

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/{twitId}/like` | Like a twit |
| `DELETE` | `/{twitId}/unlike` | Unlike a twit |
| `GET` | `/twit/{twitId}` | Get all likes for a twit |

### Payment / Subscription APIs

Base path: `/api/plan`

These APIs are only active when `razorpay.enabled=true`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/plan/subscribe/{planType}` | Create a Razorpay payment link for a plan |
| `GET` | `/api/plan/{paymentLinkId}` | Fetch payment link status and update verification if paid |

### Public API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Simple health/welcome response |

## Frontend Overview

The React app consumes the backend API and provides the full user experience.

### Frontend Capabilities

- Auth screens for sign up, sign in, and Google login
- Home feed with post composer and media upload
- Emoji picker for posts
- Delete and reply flows for posts
- Explore page with user search
- Profile page with tweets, likes, and profile editing
- Theme switching between light and dark Owl styles
- Uploads to Cloudinary for images and videos
- JWT stored in localStorage and attached to API requests

### Frontend Stack

- React app bootstrapped with `react-scripts`
- Redux store with auth, twit, and theme reducers
- Axios API client configured in `src/Config/apiConfig.js`
- Google OAuth provider initialized in `src/index.js`
- UI built with Material UI, Tailwind CSS, and custom theme files

### Key Frontend Environment Notes

- Frontend API base URL is `http://localhost:5454`
- Google OAuth is initialized with the client ID in `src/index.js`
- The app uses `@react-oauth/google` for the auth button and Google credential flow

## Running the Project Locally

### Backend

```bash
cd "backend spring boot"
./mvnw spring-boot:run
```

If you are on Windows, use:

```bash
mvnw.cmd spring-boot:run
```

### Frontend

```bash
cd "frontend react"
npm install
npm start
```

## Environment Variables

The backend reads sensitive values from environment variables where possible.

Recommended variables:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `RAZORPAY_API_KEY`
- `RAZORPAY_API_SECRET`
- `DB_PASSWORD`

## Notes

- The project currently uses a monorepo-style folder layout with separate backend and frontend directories.
- The backend is the source of truth for authentication, authorization, and business logic.
- The frontend focuses on presentation, state management, and API consumption.

## Future Improvements

- Add API documentation with Swagger/OpenAPI
- Add automated tests for backend controllers and services
- Add CI/CD for build and deploy validation
- Externalize more configuration values for production environments
- Improve file upload progress handling and media validation

## License

No license file is currently included in the repository.
