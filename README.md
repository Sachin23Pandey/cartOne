# 🛒 **CartOne: Full-Stack E-Commerce Platform**


![**React**](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![**Node.js**](https://img.shields.io/badge/Node.js-Backend-green?style=for-the-badge&logo=node.js)
![**TailwindCSS**](https://img.shields.io/badge/TailwindCSS-Design-teal?style=for-the-badge&logo=tailwindcss)
![**MongoDB**](https://img.shields.io/badge/MongoDB-Atlas-success?style=for-the-badge&logo=mongodb)
![**Firebase**](https://img.shields.io/badge/Firebase-Auth-orange?style=for-the-badge&logo=firebase)
![**Razorpay**](https://img.shields.io/badge/Razorpay-Payments-blueviolet?style=for-the-badge&logo=razorpay)
![**Cloudinary**](https://img.shields.io/badge/Cloudinary-Storage-lightblue?style=for-the-badge&logo=cloudinary)
![**Vite**](https://img.shields.io/badge/Vite-Bundler-yellow?style=for-the-badge&logo=vite)


A robust and scalable multi-module **E-Commerce Platform** built with **React**, **Node.js**, **Express**, and **MongoDB**, with integrations for **[Razorpay](https://razorpay.com/)** 💳, **[Cloudinary](https://cloudinary.com/)** ☁️, and **[Firebase](https://firebase.google.com/)** 🔥.  

CartOne includes:
- 🛍️ **User Frontend**
- 🧑‍💻 **Admin Dashboard**
- ⚙️ **Backend API**

Together, they handle everything — **product management**, **authentication**, **orders**, and **secure payments** — in one seamless platform.

---

## 🚀 **Features**

✅ **Modern Frontend**
- Built using **React**, **Vite**, **TailwindCSS**, and **Context API**  
- Fully responsive (Desktop 🖥️ | Tablet 📱 | Mobile 📲)

✅ **Admin Dashboard**
- Manage products, users, and orders efficiently  

✅ **Backend API**
- RESTful APIs built with **Express.js** and **Mongoose**

✅ **Authentication & Authorization**
- JWT-based Auth 🔐  
- Google OAuth via **Firebase**  
- Admin login and role management  

✅ **Payments**
- Secure payment gateway powered by **[Razorpay](https://razorpay.com/docs/api/)** (Test Mode Ready)

✅ **Media Handling**
- Image uploads and storage via **[Cloudinary](https://cloudinary.com/documentation)**

✅ **Notifications & Social Login**
- Integrated **[Firebase Authentication](https://firebase.google.com/docs/auth)** and **Push Notifications**

---

## 💡 **Quick Start (Local Development)**

### **🧩 Prerequisites**
Make sure you have:
- [Node.js](https://nodejs.org/en/) v18 or above  
- [MongoDB Atlas](https://www.mongodb.com/atlas/database) or Local MongoDB  
- Optional: Accounts for  
  - [Cloudinary](https://cloudinary.com/)  
  - [Razorpay](https://razorpay.com/)  
  - [Firebase](https://firebase.google.com/)

---

## **1️⃣ Clone the Repository**

```bash
git clone https://github.com/Sachin23Pandey/cartOne.git

```

## 2️⃣ Create .env files
#### 📁 Inside the backend/ folder

Create a file named `.env` and paste your credentials:

```bash
MONGODB_URL=your_mongodb_url_here
JWT_SECRET=your_jwt_secret_here

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

```
**You can Use** :

- JWT_SECRET="EWQS25554cfdXHWSJW4Y53"
- ADMIN_EMAIL = "admin@cartone.com"
- ADMIN_PASSWORD = "admin1234567"

#### 📁 Inside the frontend/ folder

Create a file named `.env` and paste your credentials:

```bash
VITE_FIREBASE_APIKEY=your_firebase_apikey
RAZORPAY_KEY_ID=your_razorpay_key_id
```
>**⚠️ Important: Without setting these environment variables, the website will not function properly.**

## 3️⃣ Install Dependencies and Run the Server

#### Navigate through `cd` on : 

- **admin**

Write these commands : 
```bash
npm install
```
```bash
npm run dev
```

- **frontend** 

Write these commands : 
```bash
npm install
```
```bash
npm run dev
```

- **backend**

Write these commands : 
```bash
npm install
```
```bash
npm run dev
```


Now! You’re all set 🎉!

## 📦 **Tech Stack**

| 🧩 Layer          | ⚙️ Technology                           |
| :---------------- | :-------------------------------------- |
| 🎨 Frontend       | React, Vite, TailwindCSS                |
| 🖥️ Backend        | Node.js, Express.js                     |
| 🗄️ Database       | MongoDB Atlas                           |
| 🔐 Authentication | Firebase Auth, JWT                      |
| 💳 Payments       | Razorpay                                |
| ☁️ Media Storage  | Cloudinary                              |

---

## 🤝 **Contributing & Feedback**

Contributions, issues, and feature requests are always welcome!  
Feel free to **fork this repository**, open an **issue**, or submit a **pull request** to help improve this project. 🚀  

> ❌ **Never commit `.env` files or any sensitive credentials.**

---

## 🧠 **Useful Developer Links**

Here are some quick access links for services used in this project:

- 🔥 **[Firebase Console](https://console.firebase.google.com/)** — Manage authentication, hosting, and cloud messaging  
- 💳 **[Razorpay Dashboard](https://dashboard.razorpay.com/)** — Monitor and test payment transactions  
- 🗄️ **[MongoDB Atlas](https://cloud.mongodb.com/)** — Cloud-based database for storing and managing your data  
- ☁️ **[Cloudinary Dashboard](https://cloudinary.com/console)** — Upload, manage, and optimize product images  

---

## 🧑‍💻 **Connect With Me**

> Made with ❤️ Me **cartOne** team : 

- 🌐 [**GitHub**](https://github.com/Sachin23Pandey)  
- 💼 [**LinkedIn**](https://linkedin.com/in/sachin-pandey-9455a7262)

---