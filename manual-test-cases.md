Test ID	Test Case Name	Steps	Expected Result

TC-001	Valid Login with Standard User	1. Navigate to the login page.
2. Enter username standard_user.
3. Enter password secret_sauce.
4. Click the 'Login' button.	User is successfully authenticated and redirected to the Products inventory page.

TC-002	Invalid Login with Wrong Password	1. Navigate to the login page.
2. Enter username standard_user.
3. Enter an incorrect password.
4. Click the 'Login' button.	An error message "Epic sadface: Username and password do not match any user in this service" is displayed.

TC-003	Locked Out User Login	1. Navigate to the login page.
2. Enter username locked_out_user.
3. Enter password secret_sauce.
4. Click the 'Login' button.	An error message "Epic sadface: Sorry, this user has been locked out." is displayed and login is blocked.

TC-004	Sort Products Low to High	1. Log in successfully.
2. From the product sort dropdown, select "Price (low to high)".	The products are sorted and displayed in ascending order of price.

TC-005	Sort Products High to Low	1. Log in successfully.
2. From the product sort dropdown, select "Price (high to low)".	The products are sorted and displayed in descending order of price.

TC-006	Add Single Product to Cart	1. Log in successfully.
2. Click the "Add to cart" button for any product.	The shopping cart icon in the top-right updates to show a badge with the number "1".

TC-007	Add Multiple Products to Cart	1. Log in successfully.
2. Click "Add to cart" for three different products.	The shopping cart icon badge updates to show the number "3".

TC-008	Remove Product from Cart Page	1. Add a product to the cart.
2. Click the shopping cart icon to go to the cart page.
3. Click the "Remove" button for the added product.	The product is removed from the cart. The cart item count is updated, and the product is no longer listed on the cart page.

TC-009	Complete Checkout with Valid Data	1. Add a product and go to the cart.
2. Click 'Checkout'.
3. Fill in all required fields (First Name, Last Name, Zip/Postal Code).
4. Click 'Continue'.
5. Click 'Finish' on the overview page.	The user is redirected to the checkout complete page, which displays the confirmation message "Thank you for your order!".

TC-010	Checkout with Missing First Name	1. Add a product and proceed to checkout.
2. On the information page, leave the 'First Name' field empty.
3. Fill in the other required fields.
4. Click 'Continue'.	The checkout process is halted, and an error message "Error: First Name is required" is displayed.

TC-011	Price Validation in Checkout Summary	1. Add one or more products to the cart.
2. Proceed through checkout to the 'Checkout: Overview' page.	The 'Item Total' correctly sums the product prices. The 'Total' price is calculated correctly as Item Total + Tax.

TC-012	Successful Order Completion	1. Add items and complete the entire checkout process with valid information.
2. On the final overview page, click the 'Finish' button.	The order is processed successfully. The page displays a success message ("Thank you for your order!") and a 'Back Home' button.
