package backend.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class CartModel {
    @Id
    @GeneratedValue
    private Long id;
    private Long userId;
    private Long plantId;
    private String plantName;
    private Double plantPrice;
    private String plantImage;
    private Integer quantity;
    private Double subtotal;

    public CartModel() {
    }

    public CartModel(Long id, Long userId, Long plantId, String plantName, Double plantPrice, 
                    String plantImage, Integer quantity, Double subtotal) {
        this.id = id;
        this.userId = userId;
        this.plantId = plantId;
        this.plantName = plantName;
        this.plantPrice = plantPrice;
        this.plantImage = plantImage;
        this.quantity = quantity;
        this.subtotal = subtotal;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Long getPlantId() {
        return plantId;
    }

    public void setPlantId(Long plantId) {
        this.plantId = plantId;
    }

    public String getPlantName() {
        return plantName;
    }

    public void setPlantName(String plantName) {
        this.plantName = plantName;
    }

    public Double getPlantPrice() {
        return plantPrice;
    }

    public void setPlantPrice(Double plantPrice) {
        this.plantPrice = plantPrice;
    }

    public String getPlantImage() {
        return plantImage;
    }

    public void setPlantImage(String plantImage) {
        this.plantImage = plantImage;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(Double subtotal) {
        this.subtotal = subtotal;
    }
}
