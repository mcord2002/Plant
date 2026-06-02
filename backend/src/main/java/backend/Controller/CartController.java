package backend.Controller;

import backend.Exseption.UserNotFoundException;
import backend.Model.CartModel;
import backend.Repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import jakarta.transaction.Transactional;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/cart")
public class CartController {
    @Autowired
    private CartRepository cartRepository;

    // Add item to cart
    @PostMapping("/add")
    public CartModel addToCart(@RequestBody CartModel newCartItem) {
        if (newCartItem.getUserId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Missing userId");
        }
        if (newCartItem.getPlantId() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Missing plantId");
        }

        // Sanitize incoming data
        int incomingQty = (newCartItem.getQuantity() == null || newCartItem.getQuantity() < 1)
                ? 1
                : newCartItem.getQuantity();
        double incomingPrice = newCartItem.getPlantPrice() == null ? 0d : newCartItem.getPlantPrice();
        String incomingName = (newCartItem.getPlantName() == null || newCartItem.getPlantName().isBlank())
            ? "Plant"
            : newCartItem.getPlantName();
        if (incomingName.length() > 255) {
            incomingName = incomingName.substring(0, 255);
        }

        String incomingImage = (newCartItem.getPlantImage() == null || newCartItem.getPlantImage().isBlank())
            ? "/placeholder-plant.jpg"
            : newCartItem.getPlantImage();
        // Avoid oversized/base64 image strings blowing up the column size
        if (incomingImage.length() > 500) {
            incomingImage = "/placeholder-plant.jpg";
        }
        newCartItem.setQuantity(incomingQty);
        newCartItem.setPlantPrice(incomingPrice);
        newCartItem.setPlantName(incomingName);
        newCartItem.setPlantImage(incomingImage);

        // Check if item already exists in user's cart
        try {
            var existingItem = cartRepository.findByUserIdAndPlantId(
                newCartItem.getUserId(),
                newCartItem.getPlantId()
            );

            if (existingItem.isPresent()) {
                // Update quantity and subtotal safely
                CartModel item = existingItem.get();
                int currentQty = item.getQuantity() == null ? 0 : item.getQuantity();
                double price = item.getPlantPrice() == null ? incomingPrice : item.getPlantPrice();
                int newQty = Math.max(1, currentQty + incomingQty);
                item.setQuantity(newQty);
                item.setPlantPrice(price);
                item.setSubtotal(price * newQty);
                return cartRepository.save(item);
            }

            // Add new item if it doesn't exist
            newCartItem.setSubtotal(incomingPrice * incomingQty);
            return cartRepository.save(newCartItem);
        } catch (DataIntegrityViolationException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid cart data", e);
        }
    }

    // Get cart items by user
    @GetMapping("/user/{userId}")
    public List<CartModel> getCartByUser(@PathVariable Long userId) {
        return cartRepository.findByUserId(userId);
    }

    // Update cart item quantity
    @PutMapping("/{id}")
    public CartModel updateCartItem(@RequestBody CartModel newCartItem, @PathVariable Long id) {
        return cartRepository.findById(id)
                .map(cartItem -> {
                    int qty = newCartItem.getQuantity() == null ? (cartItem.getQuantity() == null ? 1 : cartItem.getQuantity()) : newCartItem.getQuantity();
                    if (qty < 1) {
                        qty = 1;
                    }
                    double price = cartItem.getPlantPrice() == null ? 0d : cartItem.getPlantPrice();
                    cartItem.setQuantity(qty);
                    cartItem.setPlantPrice(price);
                    cartItem.setSubtotal(price * qty);
                    return cartRepository.save(cartItem);
                }).orElseThrow(() -> new UserNotFoundException("Cart item not found: " + id));
    }

    // Delete cart item
    @DeleteMapping("/{id}")
    public String deleteCartItem(@PathVariable Long id) {
        if (!cartRepository.existsById(id)) {
            throw new UserNotFoundException("Cart item not found: " + id);
        }
        cartRepository.deleteById(id);
        return "Cart item deleted";
    }

    // Clear user cart
    @Transactional
    @DeleteMapping("/user/{userId}")
    public String clearCart(@PathVariable Long userId) {
        cartRepository.deleteByUserId(userId);
        return "Cart cleared";
    }
}
