package com.deep.E_Commerce.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.deep.E_Commerce.model.Order;
import com.deep.E_Commerce.model.OrderItem;
import com.deep.E_Commerce.model.Product;
import com.deep.E_Commerce.model.DTO.OrderItemRequest;
import com.deep.E_Commerce.model.DTO.OrderItemResponse;
import com.deep.E_Commerce.model.DTO.OrderRequest;
import com.deep.E_Commerce.model.DTO.OrderResponse;
import com.deep.E_Commerce.repo.OrderRepo;
import com.deep.E_Commerce.repo.ProductRepo;

@Service
public class OrderService {

    @Autowired
    private ProductRepo productRepo;
    @Autowired
    private OrderRepo orderRepo;

    public OrderResponse placeOrder(OrderRequest orderRequest) {
        Order order = new Order();
        String orderId= "ORD" + UUID.randomUUID().toString().substring(0,8).toUpperCase();
        order.setOrderId(orderId);
        order.setCustomerName(orderRequest.customerName());
        order.setEmail(orderRequest.email());
        order.setStatus("PLACED");
        order.setOrderDate(LocalDate.now());

        List<OrderItem> orderItems= new ArrayList<>();
        for(OrderItemRequest itemreq: orderRequest.items()){

            Product prouduct = productRepo.findById(itemreq.productId()).orElseThrow(()->new RuntimeException("product not found"));

            prouduct.setStockQuantity(prouduct.getStockQuantity()-itemreq.quantity());
            productRepo.save(prouduct);

            OrderItem orderItem= OrderItem.builder()
            .product(prouduct)
            .quantity(itemreq.quantity())
            .totalPrice(prouduct.getPrice().multiply(BigDecimal.valueOf(itemreq.quantity())))
            .order(order)
            .build();

            orderItems.add(orderItem);
            
            
        }
        
        order.setOrderItems(orderItems);
        Order savedOrder = orderRepo.save(order);

        List<OrderItemResponse> itemResponses= new ArrayList<>();
        for(OrderItem items: order.getOrderItems()){
            OrderItemResponse orderItemResponse= new OrderItemResponse(
                items.getProduct().getName(),
                items.getQuantity(),
                items.getTotalPrice()
            );
            itemResponses.add(orderItemResponse);
        }

        OrderResponse orderResponse = new OrderResponse(
            savedOrder.getOrderId(),
            savedOrder.getCustomerName(),
            savedOrder.getEmail(),
            savedOrder.getStatus(),
            savedOrder.getOrderDate(),
            itemResponses
        );

        return orderResponse;
    }



    //////////////////////////////////////////////////////////////////////
    public List<OrderResponse> getAllOrderResponses() {
        List<Order> orders = orderRepo.findAll();
        List<OrderResponse> orderResponses = new ArrayList<>();

        
        for (Order order:orders){
        List<OrderItemResponse> itemResponses=new ArrayList<>();

        for(OrderItem orderItem:order.getOrderItems()) {
            OrderItemResponse itemResponse=new OrderItemResponse(
                orderItem.getProduct().getName(),
                orderItem.getQuantity(),
                orderItem.getTotalPrice()
            );
        itemResponses.add(itemResponse);
    }

            OrderResponse orderResponse=new OrderResponse(
                order.getOrderId(),
                order.getCustomerName(),
                order.getEmail(),
                order.getStatus(),
                order.getOrderDate(),
                itemResponses
                
            );
            orderResponses.add(orderResponse);


        }

        return orderResponses;
    }
    
}
