# 🌿 FLORANEST - Online Plant Selling & Gardening Advisory Platform

## 📋 Project Overview

FLORANEST is a comprehensive full-stack web application for online plant selling with advanced features including AI-based plant disease detection, gardening tips, loyalty programs, and real-time order tracking.

## 🎯 Key Features

### 1. **Plant Catalog & Category System** 🌱
- Browse plants by categories (Indoor, Outdoor, Succulents, Herbs, Flowering)
- Detailed plant pages with care instructions, watering needs, sunlight requirements
- Advanced search and filtering (price, category, difficulty level, climate)
- Plant comparison feature
- Smart recommendations based on location and climate
- Image display with "View Details" button

### 2. **AI-Based Plant Disease Detection** 🔬
- Upload plant leaf images for diagnosis
- AI detects diseases (brown spot, root rot, fungus, pest attack)
- Provides care suggestions and remedies
- Suggests products (fertilizers, pesticides)
- Disease history tracking

### 3. **Gardening Tips, Blogs & Video Guides** 📚
- Blog articles (watering guides, soil tips, beginner plants)
- Video tutorials (repotting, propagation, fertilizing)
- Seasonal gardening tips
- Expert Q&A section
- Comment section for users

### 4. **Cart, Checkout & Payment** 🛒
- Add to cart functionality
- Delivery fee calculator
- Multiple payment methods (Cash on Delivery, Card, Wallet)
- Order confirmation & invoice email
- Promo code system

### 5. **Delivery Tracking System** 🚚
- Live order status (Order Received → Packed → Out for Delivery → Delivered)
- Delivery agent assignment
- Estimated delivery time
- Track delivery on map (optional)
- Delivery feedback

### 6. **Seller Dashboard** 🏪
- Add/manage plants
- Upload images, set prices, stock quantity
- Sales analytics & daily revenue
- Order management
- Customer chat support
- Discount & promotion management
- **Features: Add Plant Item, Display, Update, Delete**

### 7. **Review & Rating System** ⭐
- Customer ratings on plants (1-5 stars)
- Photo reviews
- Verified buyer badge
- AI moderation (optional)
- Review sorting (Latest, Top rated, Lowest rated)

### 8. **Loyalty Program** 🎁
- Earn coins for each purchase
- Coin redemption for discounts
- Tier levels (Bronze → Silver → Gold → Platinum)
- Birthday rewards
- Referral bonus system

### 9. **User Account Module** 👤
- Profile management
- Saved plants (Wishlist)
- Past orders
- Wallet balance
- Address book
- **Features: Register, Login, Display, Update, Delete**

### 10. **Admin Dashboard** 👨‍💼
- Product approval system
- **Seller Management**: Add, Display, Update, Delete
- **User Management**: Register, Login, Display, Update, Delete
- Blog/content management
- **Orders**: Display and reply messages
- Site analytics dashboard

### 11. **Smart Plant Recommendation Engine** 🤖
- AI-based recommendations using:
  - User location
  - Climate conditions
  - Home size
  - Sunlight availability
  - Experience level
- Example: "Your area is hot & dry → Recommended: Snake Plant, Aloe Vera"

### 12. **AI Chatbot (Gardening Assistant)** 💬
- Plant care questions
- Fertilizer mixing guide
- Disease first-aid tips
- Product recommendations
- Beginner guidance

### 13. **Weather-based Smart Alerts** ⛅
- Automatic alerts based on weather API
- Examples:
  - "Tomorrow is extremely hot — water plants more"
  - "Heavy rain expected — don't water outdoor plants"

### 14. **Virtual Garden Planner** 🎨
- Drag & drop plants into virtual garden layout
- Choose pot size, style, and color
- View plant growth simulation over time
- AI suggestions for proper spacing and sunlight placement

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 4.0.0
- **Language**: Java 17
- **Database**: MySQL
- **ORM**: JPA/Hibernate
- **Architecture**: REST API

### Frontend
- **Framework**: React.js
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Styling**: CSS3

## 📁 Project Structure

```
├── backend/
│   ├── src/main/java/backend/
│   │   ├── BackendApplication.java
│   │   ├── Controller/
│   │   │   ├── UserController.java
│   │   │   ├── AdminController.java
│   │   │   ├── SellerController.java
│   │   │   ├── PlantController.java
│   │   │   ├── CartController.java
│   │   │   ├── OrderController.java
│   │   │   ├── ReviewController.java
│   │   │   ├── LoyaltyController.java
│   │   │   ├── BlogController.java
│   │   │   ├── DiseaseDetectionController.java
│   │   │   └── CategoryController.java
│   │   ├── Model/
│   │   │   ├── UserModel.java
│   │   │   ├── AdminModel.java
│   │   │   ├── SellerModel.java
│   │   │   ├── PlantModel.java
│   │   │   ├── CartModel.java
│   │   │   ├── OrderModel.java
│   │   │   ├── ReviewModel.java
│   │   │   ├── LoyaltyModel.java
│   │   │   ├── BlogModel.java
│   │   │   ├── DiseaseDetectionModel.java
│   │   │   └── CategoryModel.java
│   │   ├── Repository/
│   │   │   └── [All Repository Interfaces]
│   │   └── Exception/
│   │       ├── UserNotFoundException.java
│   │       └── UserNotFoundAdvice.java
│   ├── resources/
│   │   └── application.properties
│   └── pom.xml
│
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── componet/
    │   │   ├── Home/
    │   │   │   ├── Home.js
    │   │   │   └── Home.css
    │   │   ├── PlantCatalog/
    │   │   │   ├── PlantCatalog.js
    │   │   │   └── PlantCatalog.css
    │   │   ├── AdminDashboard/
    │   │   │   ├── AdminDashboard.js
    │   │   │   └── AdminDashboard.css
    │   │   ├── Register/
    │   │   ├── Login/
    │   │   ├── UserProfile/
    │   │   └── UpdateProfile/
    │   └── index.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 14 or higher
- MySQL 8.0 or higher
- Maven
- IntelliJ IDEA (for backend)
- VS Code (for frontend)

### Backend Setup

1. **Create MySQL Database**
```sql
CREATE DATABASE db;
```

2. **Configure Database**
Edit `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/db
spring.datasource.username=root
spring.datasource.password=2026
```

3. **Run Backend**
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend will run on: `http://localhost:8080`

### Frontend Setup

1. **Install Dependencies**
```bash
cd frontend
npm install
```

2. **Install Required Packages**
```bash
npm install react-router-dom axios
```

3. **Run Frontend**
```bash
npm start
```
Frontend will run on: `http://localhost:3000`

## 📡 API Endpoints

### User Management
- `POST /user` - Register user
- `POST /login` - User login
- `GET /user` - Get all users
- `GET /user/{id}` - Get user by ID
- `PUT /user/{id}` - Update user
- `DELETE /user/{id}` - Delete user

### Admin Management
- `POST /admin/register` - Register admin
- `POST /admin/login` - Admin login
- `GET /admin/all` - Get all admins
- `PUT /admin/{id}` - Update admin
- `DELETE /admin/{id}` - Delete admin

### Seller Management
- `POST /seller/register` - Register seller
- `POST /seller/login` - Seller login
- `GET /seller/all` - Get all sellers
- `GET /seller/status/{status}` - Get sellers by status
- `PUT /seller/{id}/status` - Update seller status (approve/reject)
- `DELETE /seller/{id}` - Delete seller

### Plant Management
- `POST /plant/add` - Add new plant
- `POST /plant/upload` - Upload plant image
- `GET /plant/all` - Get all plants
- `GET /plant/approved` - Get approved plants
- `GET /plant/category/{category}` - Get plants by category
- `GET /plant/seller/{sellerId}` - Get plants by seller
- `GET /plant/search/{name}` - Search plants
- `PUT /plant/{id}` - Update plant
- `PUT /plant/{id}/status` - Update plant status
- `DELETE /plant/{id}` - Delete plant

### Cart Management
- `POST /cart/add` - Add to cart
- `GET /cart/user/{userId}` - Get user cart
- `PUT /cart/{id}` - Update cart item
- `DELETE /cart/{id}` - Remove cart item
- `DELETE /cart/user/{userId}` - Clear cart

### Order Management
- `POST /order/create` - Create order
- `GET /order/all` - Get all orders
- `GET /order/user/{userId}` - Get user orders
- `GET /order/seller/{sellerId}` - Get seller orders
- `PUT /order/{id}/status` - Update order status

### Review Management
- `POST /review/add` - Add review
- `GET /review/plant/{plantId}` - Get plant reviews
- `GET /review/plant/{plantId}/latest` - Get latest reviews
- `PUT /review/{id}` - Update review
- `PUT /review/{id}/helpful` - Mark review helpful

### Loyalty Program
- `POST /loyalty/create` - Create loyalty account
- `GET /loyalty/user/{userId}` - Get user loyalty
- `PUT /loyalty/user/{userId}/add-coins` - Add coins
- `PUT /loyalty/user/{userId}/redeem` - Redeem coins

### Blog Management
- `POST /blog/create` - Create blog
- `GET /blog/all` - Get all blogs
- `GET /blog/category/{category}` - Get blogs by category
- `PUT /blog/{id}/view` - Increment views
- `PUT /blog/{id}/like` - Like blog

### Disease Detection
- `POST /disease/detect` - Upload and detect disease
- `GET /disease/user/{userId}` - Get user detection history

## 🎨 Design Features

### Modern UI/UX
- Green theme matching plant/nature aesthetic
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Card-based layouts
- Image galleries

### Color Scheme
- Primary: `#2d5016` (Dark Green)
- Secondary: `#4a7c2f` (Medium Green)
- Accent: `#c8e6c9` (Light Green)
- Background: `#f5f5f5` (Light Gray)

## 📊 Database Models

1. **UserModel** - User information with wallet, profile
2. **AdminModel** - Admin credentials and permissions
3. **SellerModel** - Seller details with shop info and revenue
4. **PlantModel** - Complete plant details with care instructions
5. **CartModel** - Shopping cart items
6. **OrderModel** - Order details with tracking
7. **ReviewModel** - Product reviews with ratings
8. **LoyaltyModel** - Loyalty points and tier system
9. **BlogModel** - Blog posts with views/likes
10. **DiseaseDetectionModel** - AI disease detection records
11. **CategoryModel** - Plant categories

## 🔒 Security Features
- Password authentication
- Role-based access control (User, Seller, Admin)
- Seller approval system
- Product approval workflow
- Secure file upload

## 📈 Future Enhancements
- Payment gateway integration (Stripe/PayPal)
- Real-time chat support
- Mobile app (React Native)
- Advanced AI plant recommendations using ML models
- GPS-based delivery tracking
- Social media integration
- Newsletter subscription
- Multi-language support

## 👨‍💻 Development Team
- Backend: Spring Boot + MySQL
- Frontend: React.js
- Design: Modern Green Theme

## 📝 License
This project is developed for educational purposes.

## 📞 Contact
Email: info@floranest.com

---

**© 2026 FLORANEST - Nurture Your Green Space** 🌿
