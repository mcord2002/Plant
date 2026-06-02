# Quick Start Guide - Admin Dashboard Setup

## 🚀 Step 1: Start Backend Server

```bash
cd backend
./mvnw spring-boot:run
# OR on Windows:
mvnw.cmd spring-boot:run
```

Backend will start on: **http://localhost:8080**

---

## 🚀 Step 2: Start Frontend Server

```bash
cd frontend
npm start
```

Frontend will start on: **http://localhost:3000**

---

## 👨‍💼 Step 3: Register First Admin

### Option A: Using Postman/Thunder Client/cURL

**Endpoint:** `POST http://localhost:8080/admin/register`

**Request Body (JSON):**
```json
{
  "username": "admin",
  "email": "admin@floranest.com",
  "password": "admin123",
  "role": "ADMIN"
}
```

**Response:**
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@floranest.com",
  "password": "admin123",
  "role": "ADMIN"
}
```

### Option B: Using cURL Command

```bash
curl -X POST http://localhost:8080/admin/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"admin\",\"email\":\"admin@floranest.com\",\"password\":\"admin123\",\"role\":\"ADMIN\"}"
```

### Option C: Using PowerShell

```powershell
$body = @{
    username = "admin"
    email = "admin@floranest.com"
    password = "admin123"
    role = "ADMIN"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/admin/register" -Method POST -Body $body -ContentType "application/json"
```

---

## 🔐 Step 4: Login to Admin Dashboard

1. **Navigate to:** http://localhost:3000/admin-login

2. **Enter Credentials:**
   - Email: `admin@floranest.com`
   - Password: `admin123`

3. **Click:** "Login to Dashboard"

4. **You'll be redirected to:** http://localhost:3000/admin-enhanced

---

## 📊 Step 5: Explore Dashboard Features

### Available Tabs:

1. **📊 Analytics Dashboard**
   - View total users, sellers, products, orders
   - See revenue and growth metrics
   - Check recent order activity

2. **👨‍💼 Admin Management**
   - Register additional admins
   - View all admin accounts
   - Delete admin accounts

3. **👥 User Management**
   - View all registered users
   - Edit user details inline
   - Delete user accounts

4. **🏪 Seller Management**
   - Approve pending sellers
   - Edit seller information
   - Delete seller accounts
   - View seller revenue

5. **🌱 Product Approval**
   - Review pending products
   - Approve or reject products
   - View product details and images

6. **📦 Order Tracking**
   - View all orders
   - Update order status
   - Send messages to customers
   - View order history

7. **📝 Blog Management**
   - Create new blog posts
   - Edit existing blogs
   - Delete blog content
   - View blog statistics

8. **📁 Categories**
   - View all plant categories

---

## 🎯 Quick Actions

### Approve a Seller
```
1. Go to "Seller Management" tab
2. Find seller with "PENDING" status
3. Click "✅ Approve" button
```

### Approve a Product
```
1. Go to "Product Approval" tab
2. Find product card with "PENDING" badge
3. Click "✅ Approve" button
```

### Update Order Status
```
1. Go to "Order Tracking" tab
2. Find the order card
3. Select new status from dropdown
4. Click "Update Status" button
```

### Send Message to Customer
```
1. Go to "Order Tracking" tab
2. Find the order card
3. Type message in text area
4. Click "📨 Send Message" button
```

### Create a Blog Post
```
1. Go to "Blog Management" tab
2. Click "+ Create New Blog Post" button
3. Fill in: Title, Category, Author, Content
4. Click "Publish Blog" button
```

---

## 🔄 Testing the Complete Flow

### 1. Register Test Seller
```bash
curl -X POST http://localhost:8080/seller/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Seller\",\"email\":\"seller@test.com\",\"password\":\"123\",\"shopName\":\"Green Plants Co\",\"phone\":\"1234567890\",\"status\":\"PENDING\"}"
```

### 2. Login to Admin Dashboard
- Go to: http://localhost:3000/admin-login
- Login with admin credentials

### 3. Approve the Seller
- Click "Seller Management"
- Find "Test Seller" with PENDING status
- Click "Approve"

### 4. Seller Adds Product (simulate)
```bash
curl -X POST http://localhost:8080/plant/create \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Monstera\",\"scientificName\":\"Monstera deliciosa\",\"price\":29.99,\"stockQuantity\":10,\"category\":\"Indoor\",\"sellerId\":1,\"sellerName\":\"Test Seller\",\"status\":\"PENDING\"}"
```

### 5. Approve the Product
- Go to "Product Approval" tab
- Find "Monstera" card
- Click "Approve"

### 6. Create Test Order
```bash
curl -X POST http://localhost:8080/order/create \
  -H "Content-Type: application/json" \
  -d "{\"userId\":1,\"userName\":\"John Doe\",\"userEmail\":\"john@test.com\",\"userPhone\":\"9876543210\",\"deliveryAddress\":\"123 Main St\",\"totalAmount\":29.99,\"deliveryFee\":5.0,\"finalAmount\":34.99,\"paymentMethod\":\"COD\",\"orderStatus\":\"Order Received\"}"
```

### 7. Manage the Order
- Go to "Order Tracking" tab
- Find the order
- Update status to "Packed"
- Send message: "Your order has been packed and will ship soon!"

---

## 📈 Sample Data for Testing Analytics

### Create Multiple Users
```bash
for i in {1..5}; do
  curl -X POST http://localhost:8080/user/register \
    -H "Content-Type: application/json" \
    -d "{\"name\":\"User$i\",\"email\":\"user$i@test.com\",\"password\":\"123\"}"
done
```

### Create Multiple Products
```bash
curl -X POST http://localhost:8080/plant/create -H "Content-Type: application/json" -d "{\"name\":\"Snake Plant\",\"price\":19.99,\"stockQuantity\":20,\"category\":\"Indoor\",\"sellerId\":1,\"sellerName\":\"Test Seller\",\"status\":\"APPROVED\"}"

curl -X POST http://localhost:8080/plant/create -H "Content-Type: application/json" -d "{\"name\":\"Peace Lily\",\"price\":24.99,\"stockQuantity\":15,\"category\":\"Indoor\",\"sellerId\":1,\"sellerName\":\"Test Seller\",\"status\":\"APPROVED\"}"

curl -X POST http://localhost:8080/plant/create -H "Content-Type: application/json" -d "{\"name\":\"Aloe Vera\",\"price\":14.99,\"stockQuantity\":30,\"category\":\"Succulent\",\"sellerId\":1,\"sellerName\":\"Test Seller\",\"status\":\"PENDING\"}"
```

### Create Blog Post
```bash
curl -X POST http://localhost:8080/blog/create \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"10 Best Indoor Plants for Beginners\",\"content\":\"Indoor plants are a great way to bring nature into your home...\",\"author\":\"Admin\",\"category\":\"Care Tips\",\"publishDate\":\"2026-01-14T10:00:00\"}"
```

---

## 🎨 Customization Tips

### Change Dashboard Colors
Edit: `frontend/src/componet/AdminDashboard/EnhancedAdminDashboard.css`

```css
/* Primary color */
--primary-green: #2d5016;
--success-green: #4caf50;

/* Update sidebar background */
.admin-sidebar {
    background: linear-gradient(180deg, #2d5016 0%, #1a3d0f 100%);
}
```

### Add Custom Metrics
Edit: `backend/src/main/java/backend/Controller/AdminController.java`

```java
@GetMapping("/analytics")
public ResponseEntity<Map<String, Object>> getAnalytics() {
    // Add your custom metrics here
    analytics.put("customMetric", calculateCustomValue());
    return ResponseEntity.ok(analytics);
}
```

---

## 🐛 Troubleshooting

### Issue: Cannot login to admin dashboard
**Solution:** Verify admin is registered in database
```sql
SELECT * FROM admin_model;
```

### Issue: Analytics showing zero
**Solution:** Add sample data using the scripts above

### Issue: CORS error
**Solution:** Check AdminController has `@CrossOrigin("http://localhost:3000")`

### Issue: Orders not loading
**Solution:** Verify backend OrderController is running and database connection is active

### Issue: Product images not showing
**Solution:** Check file upload path in application.properties and ensure images exist

---

## 📞 Support

For issues or questions:
- Check console logs (F12 in browser)
- Verify backend logs in terminal
- Check network tab for API responses
- Ensure MySQL database is running

---

## ✅ Checklist

- [ ] MySQL database running on port 3306
- [ ] Backend running on port 8080
- [ ] Frontend running on port 3000
- [ ] At least one admin registered
- [ ] Successfully logged into dashboard
- [ ] Can view analytics
- [ ] Can manage users/sellers
- [ ] Can approve products
- [ ] Can track orders
- [ ] Can create blogs

---

**🎉 You're all set! Enjoy managing your FLORANEST platform!**
