# Security Notes for MERN Stack Authentication System

This document explains the security architecture of the implementation, analyzing the theoretical concepts, structural tradeoffs, potential risks, and best practices.

---

## 1. Password Hashing (bcryptjs)

Storing passwords in plain text is a critical security vulnerability. If the database is compromised, all user accounts are immediately exposed.

### How We Handle It
In `backend/models/User.js`, we use `bcryptjs` (a pure JavaScript version of the bcrypt hashing algorithm) to hash passwords before storing them.

- **Salting**: Before hashing, we generate a cryptographically secure random value called a **salt** (with cost factor `10`). Salting ensures that two users with the identical password will have completely different hashes. This renders pre-computed attacks (like Rainbow Tables) useless.
- **Adaptive Hashing**: Bcrypt is a slow, CPU-bound algorithm. Its work factor (rounds of salting) can be increased to counter advances in hardware computational power.
- **Mongoose Middleware Hook**: Hashing is handled transparently inside the schema's `.pre('save')` lifecycle hook, ensuring a plain text password is never stored or updated.
- **Verification**: When logging in, the schema method `comparePassword` uses `bcrypt.compare()` to securely compare the entered password with the stored hash using a constant-time algorithm, preventing **timing attacks**.

---

## 2. JWT Verification and Structure

JSON Web Tokens (JWT) are a stateless method for authorizing requests. Instead of looking up user sessions in a database on every API call, the token itself contains verified user identity claims.

### JWT Structure
A JWT consists of three parts separated by dots (`.`):
1. **Header**: Contains the token type (JWT) and the signing algorithm (HMAC SHA256).
2. **Payload**: Contains the claims (e.g., User ID, expiration timestamp). We store only the minimal identifier (`id: user._id`) in the payload to keep the size small and prevent leaking sensitive data.
3. **Signature**: Formed by taking the encoded header, encoded payload, and signing them with a secret key (`JWT_SECRET`) using the algorithm specified in the header.

### Middleware Verification
In `backend/middleware/auth.js`, the `protect` middleware:
- Extracts the token from the `Authorization: Bearer <token>` header.
- Uses `jwt.verify(token, process.env.JWT_SECRET)` to validate the signature and ensure the token has not expired or been tampered with.
- Fetches the user from the database (`User.findById(decoded.id).select('-password')`) and attaches it to the `req.user` object. If the database entry is removed or the token signature is altered, access is denied.

---

## 3. Token Storage Tradeoffs

Choosing where to store the JWT on the client side involves balancing convenience and security.

### Option A: `localStorage` / `sessionStorage` (Used in this implementation)
* **How it works**: The token is stored in the browser's storage and sent manually in the `Authorization` header via Axios request interceptors.
* **Pros**:
  - Extremely easy to implement.
  - Works out of the box when the React frontend and Express backend are hosted on separate domains/servers (cross-origin setup) without dealing with complex CORS cookie forwarding.
* **Cons**:
  - **Vulnerable to XSS (Cross-Site Scripting)**. Any malicious script running in the browser can read `localStorage` and steal the token.

### Option B: HTTP-Only Cookie (Recommended for production)
* **How it works**: The server sends the JWT in a cookie using the `Set-Cookie` header with the `httpOnly`, `secure`, and `sameSite` flags.
* **Pros**:
  - **Protects against XSS**. JavaScript code cannot read HTTP-Only cookies (`document.cookie` returns empty).
* **Cons**:
  - **Vulnerable to CSRF (Cross-Site Request Forgery)**. The browser automatically appends cookies to all requests made to the target server, allowing malicious sites to execute unauthorized actions on behalf of the logged-in user.
  - Requires active CSRF protection (e.g., double-submit cookie pattern, anti-CSRF tokens).
  - Slightly harder to set up across different domains, requiring matching subdomains or proxying.

---

## 4. Understanding Cross-Site Scripting (XSS) Risks

XSS occurs when an attacker injects malicious scripts (JavaScript) into a trusted website.

### How XSS impacts this application
Because the JWT is stored in `localStorage`, a successful XSS exploit would allow the attacker to read the storage and send the token to their own server.

### Countermeasures
1. **Sanitize user inputs**: Avoid directly rendering raw user inputs using HTML-injection properties (like `dangerouslySetInnerHTML` in React). React automatically escapes string values rendered in JSX, providing strong built-in protection against HTML injection.
2. **Content Security Policy (CSP)**: Set headers specifying what sources of scripts, stylesheets, and images are permitted to run in the application.
3. **Transition to HTTP-Only Cookies**: To secure the token against physical script extraction, configure Express to send cookie-based sessions:
   ```javascript
   res.cookie('token', token, {
     httpOnly: true, // Prevent client-side JS access
     secure: process.env.NODE_ENV === 'production', // Send only over HTTPS
     sameSite: 'strict', // Mitigate CSRF attacks
     maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
   });
   ```

---

## 5. Authentication Best Practices

For a production MERN deployment, apply the following additional security enhancements:

1. **Enable HTTPS**: Always use SSL/TLS to encrypt data in transit (protecting passwords and tokens from packet sniffing).
2. **Rate Limiting**: Apply `express-rate-limit` middleware to the login and register routes to prevent brute-force password cracking attempts.
3. **Secure Headers**: Use the `helmet` package on the backend to set HTTP security headers (including Clickjacking protection, XSS filtering, and strict transport security).
4. **Token Expiration and Rotation**: Use shorter-lived access tokens (e.g., 15 minutes) along with long-lived refresh tokens stored in HTTP-Only cookies to minimize the damage window of an intercepted token.
5. **CORS Configuration**: Restrict the `cors` middleware origin to only the specific frontend URL, instead of using the wildcard (`*`).
