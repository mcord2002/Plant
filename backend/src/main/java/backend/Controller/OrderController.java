package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.OrderModel;
import backend.Repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("http://localhost:3000")
@RequestMapping("/order")
public class OrderController {
    @Autowired
    private OrderRepository orderRepository;

    // Create new order
    @PostMapping("/create")
    public OrderModel createOrder(@RequestBody OrderModel newOrder) {
        return orderRepository.save(newOrder);
    }

    // Add new order (alias for create)
    @PostMapping("/add")
    public OrderModel addOrder(@RequestBody OrderModel newOrder) {
        return orderRepository.save(newOrder);
    }

    // Get all orders
    @GetMapping("/all")
    public List<OrderModel> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get orders by user
    @GetMapping("/user/{userId}")
    public List<OrderModel> getOrdersByUser(@PathVariable Long userId) {
        return orderRepository.findByUserId(userId);
    }

    // Get orders by seller
    @GetMapping("/seller/{sellerId}")
    public List<OrderModel> getOrdersBySeller(@PathVariable Long sellerId) {
        return orderRepository.findBySellerId(sellerId);
    }

    // Get orders by status
    @GetMapping("/status/{status}")
    public List<OrderModel> getOrdersByStatus(@PathVariable String status) {
        return orderRepository.findByOrderStatus(status);
    }

    // Get order by ID
    @GetMapping("/{id}")
    public OrderModel getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException("Order not found: " + id));
    }

    // Update order status
    @PutMapping("/{id}/status")
    public OrderModel updateOrderStatus(@PathVariable Long id, @RequestBody Map<String, String> statusUpdate) {
        return orderRepository.findById(id)
                .map(order -> {
                    order.setOrderStatus(statusUpdate.get("status"));
                    return orderRepository.save(order);
                }).orElseThrow(() -> new UserNotFoundException("Order not found: " + id));
    }

    // Update entire order (for tracking, feedback, etc)
    @PutMapping("/{id}")
    public OrderModel updateOrder(@PathVariable Long id, @RequestBody OrderModel orderDetails) {
        return orderRepository.findById(id)
                .map(order -> {
                    if (orderDetails.getOrderStatus() != null) order.setOrderStatus(orderDetails.getOrderStatus());
                    if (orderDetails.getDeliveryAgentId() != null) order.setDeliveryAgentId(orderDetails.getDeliveryAgentId());
                    if (orderDetails.getDeliveryAgentName() != null) order.setDeliveryAgentName(orderDetails.getDeliveryAgentName());
                    if (orderDetails.getDeliveryAgentPhone() != null) order.setDeliveryAgentPhone(orderDetails.getDeliveryAgentPhone());
                    if (orderDetails.getDeliveryFeedback() != null) order.setDeliveryFeedback(orderDetails.getDeliveryFeedback());
                    if (orderDetails.getDeliveryRating() != null) order.setDeliveryRating(orderDetails.getDeliveryRating());
                    if (orderDetails.getAdminMessage() != null) {
                        order.setAdminMessage(orderDetails.getAdminMessage());
                        order.setMessageDate(java.time.LocalDateTime.now());
                    }
                    return orderRepository.save(order);
                }).orElseThrow(() -> new UserNotFoundException("Order not found: " + id));
    }

    // Admin reply message to order
    @PutMapping("/{id}/message")
    public OrderModel replyToOrder(@PathVariable Long id, @RequestBody Map<String, String> messageData) {
        return orderRepository.findById(id)
                .map(order -> {
                    order.setAdminMessage(messageData.get("message"));
                    order.setMessageDate(java.time.LocalDateTime.now());
                    return orderRepository.save(order);
                }).orElseThrow(() -> new UserNotFoundException("Order not found: " + id));
    }

    // Calculate delivery fee
    @PostMapping("/delivery-fee")
    public Map<String, Double> calculateDeliveryFee(@RequestBody Map<String, Object> request) {
        // Simple calculation based on distance or location
        String location = (String) request.get("location");
        Double distance = (Double) request.get("distance");
        
        Double baseFee = 5.0;
        Double perKmFee = 0.5;
        Double deliveryFee = baseFee + (distance != null ? distance * perKmFee : 0);
        
        return Map.of("deliveryFee", deliveryFee);
    }

    // Delete order
    @DeleteMapping("/{id}")
    public String deleteOrder(@PathVariable Long id) {
        if (!orderRepository.existsById(id)) {
            throw new UserNotFoundException("Order not found: " + id);
        }
        orderRepository.deleteById(id);
        return "Order deleted";
    }
}
