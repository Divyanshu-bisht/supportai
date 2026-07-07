# 🤖 SupportAI

<p align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-green?logo=mongodb)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-orange?logo=google)
![License](https://img.shields.io/badge/License-MIT-blue)

</p>

SupportAI is a plug-and-play AI chatbot platform that allows anyone to embed an intelligent customer support assistant into any website using a **single script tag**.

The project provides a dashboard where businesses can configure their chatbot by adding business information and custom knowledge. Once configured, SupportAI generates an embeddable script that injects a fully functional AI chatbot into any website without requiring any framework integration.

---

# ✨ Features

✅ One-line chatbot integration

✅ AI powered customer support

✅ Business specific knowledge base

✅ Secure authentication

✅ Dashboard for chatbot configuration

✅ Copy-paste embed code generation

✅ Automatic widget injection

✅ Responsive modern UI

✅ MongoDB data persistence

✅ REST API architecture

✅ Built with Next.js App Router

---

# 🚀 How It Works

SupportAI consists of two major components.

## 1. Dashboard

Businesses log into the dashboard where they can configure:

- Business Name
- Support Email
- Custom Knowledge Base

These settings become the context that the AI uses while responding to visitors.

---

## 2. Embeddable Chatbot

After configuration, SupportAI generates a script similar to:

```html
<script
src="https://your-domain.com/chatbot.js"
data-owner-id="YOUR_OWNER_ID">
</script>
```

Simply paste it before the closing

```html
</body>
```

tag.

The widget automatically

- Loads itself
- Creates the chatbot interface
- Connects to SupportAI APIs
- Sends messages to Gemini AI
- Returns intelligent responses

No React.

No Next.js.

No installation.

Works on almost every website.

---

# ⚙️ Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Motion (Framer Motion successor)
- CSS Modules / Global CSS

---

## Backend

- Next.js API Routes
- REST APIs
- MongoDB
- Mongoose

---

## Authentication

- Scalekit Authentication SDK

---

## AI

- Google Gemini API
- @google/genai

---

## Database

- MongoDB Atlas
- Mongoose ODM

---

# 📸 Application Flow

```
Business Login
        │
        ▼
 Dashboard
        │
Configure Chatbot
        │
        ▼
Save Knowledge
        │
        ▼
Generate Embed Code
        │
        ▼
Paste Script Tag
        │
        ▼
Website Loads chatbot.js
        │
        ▼
Visitor Opens Chat
        │
        ▼
Gemini AI Generates Response
        │
        ▼
Answer Displayed
```

---

# 🌟 Project Highlights

### Dashboard

Configure chatbot settings in one place.

- Business name
- Support email
- Knowledge base

---

### AI Knowledge Base

Instead of training a model, simply provide information about your business.

Example:

```
We are open from 9 AM to 8 PM.
Shipping takes 3–5 days.
Refunds are available within 7 days.
```

The chatbot uses this information while answering users.

---

### Embed Anywhere

SupportAI is framework independent.

Works with:

- HTML
- React
- Next.js
- Vue
- Angular
- WordPress
- Shopify
- Static Sites

Just paste one script tag.

---

### AI Powered Conversations

Every message is processed through Google Gemini.

The AI combines:

- Business information
- Knowledge base
- User question

to generate contextual answers.

---

# 📂 Folder Structure

```text
supportai/
│
├── public/
│   ├── chatbot.js
│   ├── next.svg
│   ├── globe.svg
│   ├── window.svg
│   └── file.svg
│
├── src/
│   │
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── callback/
│   │   │   │   ├── login/
│   │   │   │   └── logout/
│   │   │   │
│   │   │   ├── chat/
│   │   │   │   └── route.ts
│   │   │   │
│   │   │   └── settings/
│   │   │       ├── get/
│   │   │       └── route.ts
│   │   │
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   │
│   │   ├── embed/
│   │   │   └── page.tsx
│   │   │
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── DashboardClient.tsx
│   │   ├── EmbedClient.tsx
│   │   ├── HomeClient.tsx
│   │   ├── dashboardclient.css
│   │   ├── embedclient.css
│   │   └── homeclient.css
│   │
│   ├── lib/
│   │   ├── db.ts
│   │   ├── getSession.ts
│   │   └── scalekit.ts
│   │
│   ├── model/
│   │   └── settings.model.ts
│   │
│   ├── proxy.ts
│   └── types.d.ts
│
├── package.json
├── next.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Divyanshu-bisht/supportai.git
```

Move into the project

```bash
cd supportai
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

# 🔐 Environment Variables

Create a

```
.env.local
```

file.

```env
MONGODB_URI=

NEXT_PUBLIC_APP_URL=

SCALEKIT_CLIENT_ID=

SCALEKIT_CLIENT_SECRET=

SCALEKIT_REDIRECT_URI=

GEMINI_API_KEY=
```

---

# 📡 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/chat` | Generate AI response |
| POST | `/api/settings` | Save chatbot settings |
| POST | `/api/settings/get` | Retrieve chatbot configuration |
| GET | `/api/auth/login` | Login |
| GET | `/api/auth/logout` | Logout |
| GET | `/api/auth/callback` | Authentication callback |

---

# 🔄 Chat Request Flow

```
User Message
      │
      ▼
Embedded Widget
      │
      ▼
/api/chat
      │
      ▼
Load Business Settings
      │
      ▼
Gemini API
      │
      ▼
AI Response
      │
      ▼
Widget UI
```

---

# 🏗 Architecture

```
                +-------------------+
                |  Business Owner   |
                +---------+---------+
                          |
                          |
                    Dashboard
                          |
                          |
                MongoDB Database
                          |
                          |
                Chatbot Settings
                          |
                          |
Website ---> chatbot.js ---> API ---> Gemini AI
                          |
                          |
                     AI Response
                          |
                          |
                     Website Visitor
```

---

# 🔒 Security

- Secure authentication using Scalekit
- Protected dashboard routes
- Environment variable management
- MongoDB server-side access
- REST API architecture
- Server-side AI requests
- No API keys exposed to clients

---

# 📈 Future Improvements

- Conversation history
- Live chat handoff
- Analytics dashboard
- Multiple chatbot themes
- Voice conversations
- File uploads
- Custom branding
- Lead capture
- FAQ training
- Website crawling
- Multi-language support
- Team management
- Chat transcripts
- AI usage analytics

---

# 💻 Built With

- Next.js
- React
- TypeScript
- MongoDB
- Mongoose
- Google Gemini
- Scalekit
- Motion

---

# 👨‍💻 Author

## Divyanshu Bisht

**GitHub**

https://github.com/Divyanshu-bisht

**LinkedIn**

https://linkedin.com/in/divyanshubisht

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

Contributions, issues, and feature requests are always welcome.

Happy Coding! 🚀
