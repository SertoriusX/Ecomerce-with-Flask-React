from core import app, db, bcrypt
from flask import request, jsonify, send_from_directory, current_app
import secrets

from .models import (
    User,
    user_form,
    Profile,
    profile_form,
    City,
    Gender,
    Category,
    city_form,
    gender_form,
    category_form,
    Product,
    product_form,
    WishList,
    wishlist_form,
    AddToCart,
    cart_form,
    CheckOut,
    checkout_form,
    OrderItem,
    Payment,
    payment_form,
    PaymentMethod,
    payment_method_form,
    Refund,
    refund_form,
    StripeEvent,
    Size,
    size_form,
    Color,
    color_form,
)
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required,create_refresh_token
import os
import json
from werkzeug.utils import secure_filename
import stripe

stripe.api_key = "sk_test_51OYG51Kj5zWaz2WJlvffvMYWtUSxBlKfb89BpKhjs3GaXOZVg8en1SRrBISDyXpgsCd3qxuZHl2ECZzjFdvK9qyG00AGfGT6hc"
GOOGLE_CLIENT_ID = (
    "523156746392-7uj411co447enaikhc1lp82o762oa6cb.apps.googleusercontent.com"
)

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)



def save_image(image_file):
    filename = secure_filename(image_file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    image_file.save(filepath)
    return filename
@app.route("/admin/users", methods=["GET"])
@jwt_required()
def get_all_users():
    current_user_id = get_jwt_identity()
    admin_user = User.query.get(current_user_id)

    if not admin_user or admin_user.role != "admin":
        return jsonify({"msg": "Only admin can view users"}), 403

    users = User.query.all()
    users_data = [
        {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "role": user.role,
        }
        for user in users
    ]

    return jsonify(users_data), 200


@app.route("/admin/users/<string:id>/role", methods=["PUT"])
@jwt_required()
def update_user_role(id):
    current_user_id = get_jwt_identity()
    admin_user = User.query.get(current_user_id)

    if not admin_user or admin_user.role != "admin":
        return jsonify({"msg": "Only admin can update roles"}), 403

    data = request.get_json()
    new_role = data.get("role")

    valid_roles = {"admin", "customer", "user"}  

    if not new_role:
        return jsonify({"msg": "Role is required"}), 400

    if new_role not in valid_roles:
        return (
            jsonify(
                {"msg": f"Invalid role. Valid roles are: {', '.join(valid_roles)}"}
            ),
            400,
        )

    user = User.query.filter_by(id=id).first()
    if not user:
        return jsonify({"msg": "User not found"}), 404

    user.role = new_role
    db.session.commit()

    return (
        jsonify(
            {
                "msg": f"User role updated to {new_role}",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "role": user.role,
                },
            }
        ),
        200,
    )


@app.route("/auth/google", methods=["POST"])
def google_login():
    try:
        data = request.get_json()

        token = data.get("token")
        if not token:
            return jsonify({"msg": "Token missing"}), 400

        try:
            idinfo = id_token.verify_oauth2_token(
                token, google_requests.Request(), GOOGLE_CLIENT_ID
            )
        except ValueError:
            return jsonify({"msg": "Invalid Google token ❌"}), 401

        email = idinfo.get("email")
        username = idinfo.get("name") or email.split("@")[0]

        user = User.query.filter_by(email=email).first()

        if not user:
            dummy_password = bcrypt.generate_password_hash(secrets.token_urlsafe(16))
            user = User(
                username=username,
                email=email,
                password=dummy_password,
                role="user", 
            )
            db.session.add(user)
            db.session.commit()

        access_token = create_access_token(
            identity=user.id,
            additional_claims={
                "username": user.username,
                "role": user.role, 
            },
        )

        return jsonify(
            {
                "access_token": access_token,
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                    "role": user.role,
                },
                "msg": "Google login successful ✅",
            }
        )

    except Exception as e:
        print("Error in /auth/google:", e)
        return jsonify({"msg": "Server error ❌", "error": str(e)}), 500


# ------------------ Register ------------------


@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    hash_password = bcrypt.generate_password_hash(password).decode("utf-8")

    if User.query.filter_by(username=username).first():
        return jsonify({"msg": "This username already exists"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"msg": "This email already exists"}), 400

    new_user = User(username=username, email=email, password=hash_password, role="user")
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"msg": "Your registration was successful"}), 201


# ------------------ Login ------------------


@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    user = User.query.filter_by(username=username).first()
    if not user and bcrypt.check_password_hash(user.password, password):
        return jsonify({"msg": "Something went wrong with your login"})
    access_token = create_access_token(identity=user.id)
    refresh_token = create_refresh_token(identity=user.id)  
    return jsonify({"access_token": access_token,         "refresh_token": refresh_token
,"user": user_form(user)})


# ------------------ Profile ------------------


@app.route("/profile", methods=["GET"])
@jwt_required()
def get_profile():
    current_user = get_jwt_identity()
    user = User.query.get(current_user)
    profile = Profile.query.filter_by(user_id=user.id).first()

    if not profile:
        return jsonify({"msg": "Profile not found"}), 404

    return jsonify({"profile": profile_form(profile)}), 200


@app.route("/profile", methods=["POST"])
@jwt_required()
def create_profile():
    current_user = get_jwt_identity()
    user = User.query.get(current_user)

    if Profile.query.filter_by(user_id=current_user).first():
        return jsonify({"msg": "Profile already exists"}), 400

    data = request.get_json()
    new_profile = Profile(
        first_name=data["first_name"],
        last_name=data["last_name"],
        city_id=data["city_id"],
        address=data["address"],
        gender_id=data["gender_id"],
        user_id=user.id,
    )
    db.session.add(new_profile)
    db.session.commit()

    return (
        jsonify(
            {
                "msg": "Profile created successfully",
                "profile": profile_form(new_profile),
            }
        ),
        201,
    )


@app.route("/profile/<string:id>", methods=["PUT"])
@jwt_required()
def update_profile(id):
    current_user = get_jwt_identity()

    user = User.query.get(current_user)
    if not user:
        return jsonify({"msg": "User not found"}), 404

    profile = Profile.query.filter_by(user_id=user.id).first()

    if not profile:
        return jsonify({"msg": "Profile does not exist"}), 404

    data = request.get_json()

    first_name = data.get("first_name", "").strip()
    last_name = data.get("last_name", "").strip()
    city_id = data.get("city_id")
    address = data.get("address", "").strip()
    gender_id = data.get("gender_id")

    if not all([first_name, last_name, city_id, address, gender_id]):
        return jsonify({"msg": "All fields are required"}), 400

    if not City.query.get(city_id):
        return jsonify({"msg": "City not found"}), 404

    if not Gender.query.get(gender_id):
        return jsonify({"msg": "Gender not found"}), 404

    profile.first_name = first_name
    profile.last_name = last_name
    profile.city_id = city_id
    profile.address = address
    profile.gender_id = gender_id

    db.session.commit()

    return jsonify({"profile": profile_form(profile)}), 200


# ------------------ Category ------------------


@app.route("/category", methods=["GET"])
def get_category():
    categories = Category.query.order_by(Category.id.asc()).all()
    category_list = []
    for category in categories:
        category_list.append(category_form(category))
    return jsonify(category_list)


@app.route("/category/<string:id>", methods=["GET"])
def get_by_id_category(id):
    category = Category.query.filter_by(id=id).first()
    return jsonify(category_form(category))


@app.route("/category", methods=["POST"])
def create_category():
    data = request.get_json()
    new_category = Category(name=data.get("name"))
    db.session.add(new_category)
    db.session.commit()
    return jsonify({"msg": "Created category"})


@app.route("/category/<string:id>", methods=["PUT"])
def update_category(id):
    category = Category.query.filter_by(id=id).first()
    data = request.get_json()
    category.name = data.get("name")
    db.session.commit()
    return jsonify({"msg": "successfully updated"})


@app.route("/category/<string:id>", methods=["DELETE"])
def delete_category(id):
    category = Category.query.filter_by(id=id).first()
    db.session.delete(category)
    db.session.commit()
    return jsonify({"msg": "Deleted category"})


# ------------------ City ------------------


@app.route("/city", methods=["GET"])
def get_city():
    objects = City.query.order_by(City.id.asc()).all()
    object_list = []
    for object in objects:
        object_list.append(city_form(object))
    return jsonify(object_list)


@app.route("/city/<string:id>", methods=["GET"])
def get_by_id_city(id):
    object = City.query.filter_by(id=id).first()
    return jsonify(city_form(object))


@app.route("/city", methods=["POST"])
def create_city():
    data = request.get_json()
    new_object = City(name=data.get("name"))
    db.session.add(new_object)
    db.session.commit()
    return jsonify({"msg": "City "})


@app.route("/city/<string:id>", methods=["PUT"])
def update_city(id):
    object = City.query.filter_by(id=id).first()
    data = request.get_json()
    object.name = data.get("name")
    db.session.commit()
    return jsonify({"msg": "successfully updated"})


@app.route("/city/<string:id>", methods=["DELETE"])
def delete_city(id):
    object = City.query.filter_by(id=id).first()
    db.session.delete(object)
    db.session.commit()
    return jsonify({"msg": "Deleted City"})


# ------------------ Gender ------------------
@app.route("/gender", methods=["GET"])
def get_gender():
    objects = Gender.query.order_by(Gender.id.asc()).all()
    object_list = []
    for object in objects:
        object_list.append(gender_form(object))
    return jsonify(object_list)


@app.route("/gender/<string:id>", methods=["GET"])
def get_by_id_gender(id):
    object = Gender.query.filter_by(id=id).first()
    return jsonify(gender_form(object))


@app.route("/gender", methods=["POST"])
def create_gender():
    data = request.get_json()
    new_object = Gender(name=data.get("name"))
    db.session.add(new_object)
    db.session.commit()
    return jsonify({"msg": "Gender"})


@app.route("/gender/<string:id>", methods=["PUT"])
def update_gender(id):
    object = Gender.query.filter_by(id=id).first()
    data = request.get_json()
    object.name = data.get("name")
    db.session.commit()
    return jsonify({"msg": "successfully updated"})


@app.route("/gender/<string:id>", methods=["DELETE"])
def delete_gender(id):
    object = Gender.query.filter_by(id=id).first()
    db.session.delete(object)
    db.session.commit()
    return jsonify({"msg": "Deleted City"})


# ------------------ size ------------------
@app.route("/size", methods=["GET"])
def get_size():
    objects = Size.query.order_by(Size.id.asc()).all()
    object_list = []
    for object in objects:
        object_list.append(size_form(object))
    return jsonify(object_list)


@app.route("/size/<string:id>", methods=["GET"])
def get_by_id_size(id):
    object = Size.query.filter_by(id=id).first()
    return jsonify(size_form(object))


@app.route("/size", methods=["POST"])
def create_size():
    data = request.get_json()
    new_object = Size(name=data.get("name"))
    db.session.add(new_object)
    db.session.commit()
    return jsonify({"msg": "Size"})


@app.route("/size/<string:id>", methods=["PUT"])
def update_size(id):
    object = Size.query.filter_by(id=id).first()
    data = request.get_json()
    object.name = data.get("name")
    db.session.commit()
    return jsonify({"msg": "successfully updated"})


@app.route("/size/<string:id>", methods=["DELETE"])
def delete_size(id):
    object = Size.query.filter_by(id=id).first()
    db.session.delete(object)
    db.session.commit()
    return jsonify({"msg": "Deleted City"})


# ------------------ Color ------------------
@app.route("/color", methods=["GET"])
def get_color():
    objects = Color.query.order_by(Color.id.asc()).all()
    object_list = []
    for object in objects:
        object_list.append(color_form(object))
    return jsonify(object_list)


@app.route("/color/<string:id>", methods=["GET"])
def get_by_id_color(id):
    object = Color.query.filter_by(id=id).first()
    return jsonify(color_form(object))


@app.route("/color", methods=["POST"])
def create_color():
    data = request.get_json()
    new_object = Color(name=data.get("name"))
    db.session.add(new_object)
    db.session.commit()
    return jsonify({"msg": "Size"})


@app.route("/color/<string:id>", methods=["PUT"])
def update_color(id):
    object = Color.query.filter_by(id=id).first()
    data = request.get_json()
    object.name = data.get("name")
    db.session.commit()
    return jsonify({"msg": "successfully updated"})


@app.route("/color/<string:id>", methods=["DELETE"])
def delete_color(id):
    object = Color.query.filter_by(id=id).first()
    db.session.delete(object)
    db.session.commit()
    return jsonify({"msg": "Deleted City"})


# ------------------ Product admin ------------------


@app.route("/product/customer", methods=["GET"])
@jwt_required()
def get_product_by_admin():
    current_user = get_jwt_identity()
    user = User.query.get(current_user)
    if user.role != "customer":
        return jsonify({"msg": "Only customer"})
    products = Product.query.filter_by(user_id=user.id).order_by(Product.id.asc()).all()
    product_list = []
    for product in products:
        product_list.append(product_form(product))
    return jsonify({"product": product_list})


@app.route("/product/customer", methods=["POST"])
@jwt_required()
def create_product_by_admin():
    current_user = get_jwt_identity()
    user = User.query.get(current_user)

    if user.role != "customer":
        return jsonify({"msg": "Only admin can create products"}), 403

    name = request.form.get("name")
    price = request.form.get("price")
    stock = request.form.get("stock", 0)
    gender_id = request.form.get("gender_id")
    category_id = request.form.get("category_id")
    size_id = request.form.get("size_id")
    color_id = request.form.get("color_id")
    description = request.form.get("description")
    img_file = request.files.get("img")

    convert_img = save_image(img_file)

    new_product = Product(
        name=name,
        img=convert_img,
        price=float(price),
        stock=int(stock),
        gender_id=gender_id,
        category_id=category_id,
        size_id=size_id,
        color_id=color_id,
        description=description,
        stars=0,
        user_id=user.id,
        is_active=True,
    )

    db.session.add(new_product)
    db.session.commit()

    return (
        jsonify(
            {
                "msg": "Product created successfully",
                "product": product_form(new_product),
            }
        ),
        201,
    )


@app.route("/product/customer/<string:id>", methods=["PUT"])
@jwt_required()
def update_product_by_admin(id):
    current_user = get_jwt_identity()
    user = User.query.get(current_user)

    if not user or user.role != "customer":
        return jsonify({"msg": "Only customers can update products"}), 403

    product = Product.query.filter_by(id=id).first()
    if not product:
        return jsonify({"msg": "Product not found"}), 404

    name = request.form.get("name")
    price = request.form.get("price")
    stock = request.form.get("stock")
    gender_id = request.form.get("gender_id")
    category_id = request.form.get("category_id")
    description = request.form.get("description")
    size_id = request.form.get("size_id")
    color_id = request.form.get("color_id")
    is_active = request.form.get("is_active")

    if name:
        product.name = name
    if price:
        product.price = float(price)
    if stock:
        product.stock = int(stock)
    if gender_id:
        product.gender_id = gender_id
    if category_id:
        product.category_id = category_id
    if size_id:
        product.size_id = size_id
    if color_id:
        product.color_id = color_id
    if description:
        product.description = description

    if is_active is not None:
        product.is_active = is_active.lower() in ['true', '1', 'yes', 'on']
    else:
        product.is_active = False

    img_file = request.files.get("img")
    if img_file:
        convert_img = save_image(img_file)
        product.img = convert_img

    db.session.commit()

    return (
        jsonify({
            "msg": "Product updated successfully",
            "product": product_form(product)
        }),
        200,
    )

@app.route("/product/customer/<string:id>", methods=["DELETE"])
@jwt_required()
def delete_product_by_admin(id):
    current_user = get_jwt_identity()
    user = User.query.get(current_user)

    if not user or user.role != "customer":
        return jsonify({"msg": "Only customers can delete products"}), 403

    product = Product.query.filter_by(id=id).first()
    if not product:
        return jsonify({"msg": "Product not found"}), 404

    db.session.delete(product)
    db.session.commit()

    return jsonify({"msg": "Product deleted successfully"}), 200

# ------------------ Product  ------------------

@app.route("/product/men", methods=["GET"])
def get_product_by_men():
    gender = Gender.query.filter_by(name="Male").first()  
    if not gender:
        return jsonify({'product': []})  

    products = Product.query.filter_by(gender_id=gender.id).order_by(Product.id.asc()).all()
    product_list = [product_form(product) for product in products]
    return jsonify({'product': product_list})

@app.route("/product/women", methods=["GET"])
def get_product_by_women():
    gender = Gender.query.filter_by(name="Famale").first()  
    if not gender:
        return jsonify({'product': []})  

    products = Product.query.filter_by(gender_id=gender.id).order_by(Product.id.asc()).all()
    product_list = [product_form(product) for product in products]
    return jsonify({'product': product_list})

@app.route("/product/kids", methods=["GET"])
def get_product_by_kids():
    gender = Gender.query.filter_by(name="Kids").first()  
    if not gender:
        return jsonify({'product': []}) 

    products = Product.query.filter_by(gender_id=gender.id).order_by(Product.id.asc()).all()
    product_list = [product_form(product) for product in products]
    return jsonify({'product': product_list})
@app.route("/product", methods=["GET"])
def get_product():
    products = Product.query.order_by(Product.id.asc()).all()
    product_list = [product_form(product) for product in products]
    return jsonify( product_list)


@app.route("/product/<string:id>", methods=["GET"])
def get_by_id_product(id):
    product = Product.query.filter_by(id=id).first()
    if not product:
        return jsonify({"msg": "Product not found"}), 404
    return jsonify({'product':product_form(product)})


# ------------------ WhishList  ------------------
@app.route("/wishlist/count", methods=["GET"])
@jwt_required()
def get_wishlist_count():
    user_id = get_jwt_identity()
    count = WishList.query.filter_by(user_id=user_id).count()
    return jsonify({"count": count})
@app.route("/wishlist", methods=["GET"])
@jwt_required()
def get_wishlist():
    user_id = get_jwt_identity()
    wish_list = []
    wishlists = WishList.query.filter_by(user_id=user_id).all()
    for wish in wishlists:
        wish_list.append(wishlist_form(wish))  
    return jsonify(wish_list)

@app.route("/wishlist/myList/a", methods=["GET"])
@jwt_required()
def get_wishlist_my_a():
    user_id = get_jwt_identity()
    wishlist = WishList.query.filter_by(user_id=user_id).all()

    result = []
    for item in wishlist:
        product = Product.query.get(item.product_id)
        if product:
            result.append({
                "wishlist_id": item.id,
                "product_id": product.id,
                "name": product.name,
                "price": product.price,
                "img": product.img
            })

    return jsonify(result)
@app.route("/wishlist/myList", methods=["GET"])
@jwt_required()
def get_wishlist_my():
    user_id = get_jwt_identity()
    wishlist = WishList.query.filter_by(user_id=user_id).all()

    result = []
    for item in wishlist:
        product = Product.query.get(item.product_id)
        if product:
            result.append({
                "wishlist_id": item.id,
                "product_id": product.id,
                "name": product.name,
                "price": product.price,
                "img": product.img
            })

    return jsonify(result)


@app.route("/wishlist/<string:id>", methods=["POST"])
@jwt_required()
def create_wishlist(id):
    current_user = get_jwt_identity()

    product = Product.query.get(id)
    if not product:
        return jsonify({"msg": "Product not found"}), 404

    existing = WishList.query.filter_by(
        user_id=current_user, product_id=id
    ).first()
    if existing:
        return jsonify({"msg": "Product already in wishlist"}), 400

    new_wishlist = WishList(user_id=current_user, product_id=id)
    db.session.add(new_wishlist)
    db.session.commit()

    return jsonify(wishlist_form(new_wishlist)), 201

@app.route("/wishlist/<string:id>", methods=["DELETE"])
@jwt_required()
def delete_wishlist(id):
    current_user = get_jwt_identity()

    wishlist_item = WishList.query.filter_by(
        user_id=current_user, product_id=id
    ).first()

    if not wishlist_item:
        print(f"Wishlist item not found for user: {current_user}, product: {id}")
        return jsonify({"msg": "Product not in wishlist"}), 404

    db.session.delete(wishlist_item)
    db.session.commit()

    return jsonify({"msg": "Product removed from wishlist"}), 200

# ------------------ addToCart  ------------------
@app.route("/addToCart", methods=["GET"])
@jwt_required()
def get_add_to_cart():
    current_user = get_jwt_identity()
    
    cart_items = (
        AddToCart.query.filter_by(user_id=current_user)
        .order_by(AddToCart.id.asc())
        .all()
    )
    
    cart_list = []
    for cart_item in cart_items:
        product = Product.query.get(cart_item.product_id)
        if product:
            cart_list.append({
                "cart_id": cart_item.id,
                "product_id": product.id,
                "quantity": cart_item.quantity,
                "product_name": product.name,
                "product_img": product.img, 
                "price": product.price,
                "stock": product.stock,
            })
    
    return jsonify(cart_list), 200


@app.route("/addToCart/<string:product_id>", methods=["POST"])
@jwt_required()
def create_add_to_cart(product_id):
    try:
        current_user = get_jwt_identity()
        user = User.query.get(current_user)
        print(f"user: {user}, role: {user.role if user else 'N/A'}")
        if not user:
            return jsonify({"msg": "User not found"}), 404
        if user.role != "user":
            return jsonify({"msg": "only user"}), 403

        product = Product.query.get(product_id)
        print(f"product: {product}")
        if not product:
            return jsonify({"msg": "Product not found"}), 404

        print(f"Product stock: {product.stock}")
        if product.stock < 1:
            return jsonify({"msg": "Product out of stock"}), 400

        cart_item = AddToCart.query.filter_by(user_id=user.id, product_id=product.id).first()
        print(f"Existing cart_item: {cart_item}")

        if cart_item:
            if cart_item.quantity < product.stock:
                cart_item.quantity += 1
                db.session.commit()
                return jsonify(cart_form(cart_item)), 200
            return jsonify({"msg": "No more stock available"}), 400

        new_item = AddToCart(user_id=user.id, product_id=product.id, quantity=1)
        db.session.add(new_item)
        db.session.commit()
        return jsonify(cart_form(new_item)), 201

    except Exception as e:
        print(f"Error in create_add_to_cart: {e}")
        import traceback
        traceback.print_exc()
        return jsonify({"msg": "Internal Server Error"}), 500


@app.route("/addToCart/<string:product_id>", methods=["PUT"])
@jwt_required()
def edit_add_to_cart(product_id):
    current_user = get_jwt_identity()
    user = User.query.get(current_user)
    if not user:
        return jsonify({"msg": "User not found"}), 404
    if user.role != "user":
        return jsonify({"msg": "only User"}), 403
    data = request.get_json()
    new_quantity = data.get("quantity")

    if new_quantity is None or not isinstance(new_quantity, int) or new_quantity < 1:
        return jsonify({"msg": "Quantity must be a positive integer"}), 400

    product = Product.query.get(product_id)
    if not product:
        return jsonify({"msg": "Product not found"}), 404

    if new_quantity > product.stock:
        return jsonify({"msg": "Not enough stock"}), 400

    cart_item = AddToCart.query.filter_by(
        user_id=user.id, product_id=product_id
    ).first()
    if not cart_item:
        return jsonify({"msg": "Product not in cart"}), 404

    cart_item.quantity = new_quantity
    db.session.commit()
    return jsonify(cart_form(cart_item)), 200


@app.route("/addToCart/<string:product_id>", methods=["DELETE"])
@jwt_required()
def delete_add_to_cart(product_id):
    current_user = get_jwt_identity()
    user = User.query.get(current_user)
    if not user:
        return jsonify({"msg": "User not found"}), 404
    if user.role != "user":
        return jsonify({"msg": "only user"}), 403

    cart_item = AddToCart.query.filter_by(
        user_id=user.id, product_id=product_id
    ).first()
    if not cart_item:
        return jsonify({"msg": "Product not in cart"}), 404

    db.session.delete(cart_item)
    db.session.commit()
    return jsonify({"msg": "Product removed from cart"}), 200

@app.route("/checkout", methods=["POST"])
@jwt_required()
def checkout():
    current_user = get_jwt_identity()
    data = request.get_json()

    cart_items = AddToCart.query.filter_by(user_id=current_user).all()
    if not cart_items:
        return jsonify({"msg": "Cart is empty"}), 400

    checkout = CheckOut(
        user_id=current_user,
        first_name=data.get("first_name"),
        last_name=data.get("last_name"),
        city_id=data.get("city_id", 1), 
        zip_code=data.get("zip_code"),
        country=data.get("country"),
        address=data.get("address"),
    )
    db.session.add(checkout)
    db.session.flush()  
    for item in cart_items:
        if item.quantity > item.product.stock:
            return jsonify({"msg": f"Not enough stock for {item.product.name}"}), 400

        order_item = OrderItem(
            checkout_id=checkout.id,
            product_id=item.product_id,
            quantity=item.quantity,
            price=item.product.price,
        )
        db.session.add(order_item)
        item.product.stock -= item.quantity
        db.session.delete(item) 
    db.session.commit()

    total_amount = sum(item.quantity * item.product.price for item in cart_items)
    return jsonify({"checkout_id": checkout.id, "total_amount": total_amount}), 201

@app.route("/create-payment-intent", methods=["POST"])
@jwt_required()
def create_payment_intent():
    data = request.get_json()
    print("Received data:", data)
    print("Request headers:", request.headers)

    if not data:
        print("No JSON payload")
        return jsonify({"msg": "Request payload must be JSON"}), 400

    amount = data.get("amount")
    currency = data.get("currency", "eur")
    print(f"Amount: {amount}, Currency: {currency}")

    if amount is None:
        print("Amount missing in payload")
        return jsonify({"msg": "Amount is required"}), 400

    try:
        amount = int(amount)
        if amount <= 0:
            print("Amount must be > 0")
            return jsonify({"msg": "Amount must be greater than zero"}), 400
    except Exception as e:
        print(f"Amount parsing error: {e}")
        return jsonify({"msg": "Amount must be a valid integer"}), 400

    try:
        print(f"Calling Stripe PaymentIntent.create with amount={amount} currency={currency}")
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            automatic_payment_methods={"enabled": True},
        )
        print("📤 Sending client_secret to frontend:", intent.client_secret)
        return jsonify({
    "client_secret": intent.client_secret,
    "payment_intent_id": intent.id
}), 200    
    except Exception as e:
        print(f"Stripe error: {e}")
        return jsonify({"error": str(e)}), 400


@app.route("/payment", methods=["POST"])
@jwt_required()
def create_payment():
    current_user = get_jwt_identity()
    data = request.get_json()

    print(f"Raw request data: {data}")  

    if not data:
        return jsonify({"msg": "Request payload must be JSON"}), 400

    payment_intent_id = data.get("payment_intent_id")
    checkout_id = data.get("checkout_id")

    if not payment_intent_id or not checkout_id:
        return jsonify({"msg": "Missing payment_intent_id or checkout_id"}), 400

    try:
        intent = stripe.PaymentIntent.retrieve(payment_intent_id)
    except Exception as e:
        print(f"Stripe retrieve error: {e}")
        return jsonify({"error": "Invalid payment_intent_id or Stripe API error"}), 400

    if intent.status != "succeeded":
        return jsonify({"msg": "Payment not completed"}), 400

    checkout = CheckOut.query.get(checkout_id)
    if not checkout:
        return jsonify({"msg": "Checkout ID not found"}), 400

    existing_payment = Payment.query.filter_by(stripe_payment_intent_id=payment_intent_id).first()
    if existing_payment:
        return jsonify({"msg": "Payment already recorded"}), 400

    try:
        new_payment = Payment(
            user_id=current_user,
            checkout_id=checkout_id,
            stripe_payment_intent_id=payment_intent_id,
            amount=int(intent.amount_received),  
            currency=intent.currency,
            status=intent.status,
            payment_method=intent.payment_method_types[0] if intent.payment_method_types else None,
        )
        db.session.add(new_payment)
        db.session.commit()
    except Exception as e:
        print(f"DB error saving payment: {e}")
        db.session.rollback()
        return jsonify({"msg": "Failed to save payment"}), 500

    return jsonify({"msg": "Payment recorded successfully", "payment": payment_form(new_payment)}), 200

@app.route("/payment-method", methods=["POST"])
@jwt_required()
def save_payment_method():
    current_user = get_jwt_identity()
    data = request.get_json()

    required_fields = ["payment_method_id", "brand", "last4", "exp_month", "exp_year"]
    for f in required_fields:
        if f not in data:
            return jsonify({"msg": f"{f} is required"}), 400

    method = PaymentMethod(
        user_id=current_user,
        stripe_payment_method_id=data["payment_method_id"],
        brand=data["brand"],
        last4=data["last4"],
        exp_month=data["exp_month"],
        exp_year=data["exp_year"],
        is_default=data.get("is_default", False),
    )

    db.session.add(method)
    db.session.commit()

    return jsonify(payment_method_form(method)), 201


@app.route("/refund", methods=["POST"])
@jwt_required()
def create_refund():
    data = request.get_json()

    required_fields = ["payment_id", "refund_id", "amount"]
    for f in required_fields:
        if f not in data:
            return jsonify({"msg": f"{f} is required"}), 400

    refund = Refund(
        payment_id=data["payment_id"],
        stripe_refund_id=data["refund_id"],
        amount=data["amount"],
        reason=data.get("reason"),
    )

    db.session.add(refund)
    db.session.commit()

    return jsonify(refund_form(refund)), 201


@app.route("/stripe/webhook", methods=["POST"])
def stripe_webhook():
    payload = request.data.decode("utf-8")
    try:
        event = json.loads(payload)
    except Exception:
        return jsonify({"msg": "Invalid payload"}), 400

    stripe_event = StripeEvent(event_id=event.get("id", "unknown"), payload=payload)
    db.session.add(stripe_event)
    db.session.commit()

    return jsonify({"msg": "Event logged"}), 200
