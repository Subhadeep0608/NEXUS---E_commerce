package com.deep.E_Commerce.model.DTO;

import java.util.List;

public record OrderRequest(
    String customerName,
    String email,
    List<OrderItemRequest> items
) {

}
