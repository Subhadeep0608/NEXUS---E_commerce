package com.deep.E_Commerce.model.DTO;

public record OrderItemRequest(
    int productId,
    int quantity
) {}
