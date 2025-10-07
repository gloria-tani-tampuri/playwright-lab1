# 🧪 Sauce Demo - Test Case Suite

This document outlines the test cases for validating the core functionalities of the Sauce Demo application.

---

## 🔐 Authentication & Login

| Test ID | Test Case Name | Steps | Expected Result |
|:---|:---|:---|:---|
| **TC-001** | **Valid Login** | 1. Navigate to login page. 2. Enter `standard_user`. 3. Enter `secret_sauce`. 4. Click 'Login'. | User is redirected to the Products page. |
| **TC-002** | **Invalid Login** | 1. Navigate to login page. 2. Enter `standard_user`. 3. Enter `wrong_password`. 4. Click 'Login'. | Error message is displayed. |
| **TC-003** | **Locked Out User** | 1. Enter `locked_out_user`. 2. Enter `secret_sauce`. 3. Click 'Login'. | Error: "Sorry, this user has been locked out." |

---

## 📦 Product Catalog

| Test ID | Test Case Name | Steps | Expected Result |
|:---|:---|:---|:---|
| **TC-004** | **Sort Products (Low to High)** | 1. Login. 2. Select "Price (low to high)" from sort dropdown. | Products are listed in ascending price order. |
| **TC-005** | **Sort Products (High to Low)** | 1. Login. 2. Select "Price (high to low)" from sort dropdown. | Products are listed in descending price order. |

---

## 🛒 Cart Management

| Test ID | Test Case Name | Steps | Expected Result |
|:---|:---|:---|:---|
| **TC-006** | **Add Single Item to Cart** | 1. Login. 2. Click "Add to cart" on any product. | Cart badge updates to show "1". |
| **TC-007** | **Add Multiple Items to Cart** | 1. Login. 2. Add 3 different products to the cart. | Cart badge updates to show "3". |
| **TC-008** | **Remove Item from Cart** | 1. Add a product. 2. Go to cart. 3. Click "Remove". | Item is removed and the cart is updated. |

---

## 💰 Checkout Process

| Test ID | Test Case Name | Steps | Expected Result |
|:---|:---|:---|:---|
| **TC-009** | **Successful Checkout** | 1. Add item > Go to cart > Checkout. 2. Fill all required fields. 3. Continue > Finish. | "Thank you for your order!" message is displayed. |
| **TC-010** | **Checkout with Missing First Name** | 1. Proceed to checkout. 2. Leave 'First Name' empty. 3. Click 'Continue'. | Error: "First Name is required" is displayed. |
| **TC-011** | **Checkout Price Validation** | 1. Complete checkout to the summary page. | Item Total + Tax = Total price. |
| **TC-012** | **Order Completion Flow** | 1. Complete the entire checkout process. 2. Click 'Finish'. | Order confirmation page is displayed successfully. |