from core import db
from uuid import uuid4
from datetime import datetime

def get_uuid():
    return uuid4().hex


# ------------------ User ------------------
class User(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    username = db.Column(db.String(32), nullable=False)
    email = db.Column(db.String(32), nullable=False)
    password = db.Column(db.String(32), nullable=False)
    role = db.Column(db.String(32), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    product = db.relationship('Product', backref='user', uselist=False)
    profile = db.relationship('Profile', backref='user', uselist=False)
    wishlist_items = db.relationship('WishList', backref='user', lazy='dynamic')
    cart_items = db.relationship('AddToCart', backref='user', lazy='dynamic')
    checkouts = db.relationship('CheckOut', backref='user', lazy='dynamic')
    payments = db.relationship('Payment', backref='user', lazy='dynamic')
    payment_methods = db.relationship('PaymentMethod', backref='user', lazy='dynamic')

    def __init__(self, username, email, password, role):
        self.username = username
        self.email = email
        self.password = password
        self.role = role

def user_form(user):
    return {
        "id": user.id,
        "username": user.username,
        "email": user.email,
        "role": user.role,
        "created_at": user.created_at.isoformat() if user.created_at else None
    }


# ------------------ Profile ------------------
class Profile(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    first_name = db.Column(db.String(32), nullable=False)
    last_name = db.Column(db.String(32), nullable=False)
    city_id = db.Column(db.String(32), db.ForeignKey('city.id'))
    address = db.Column(db.String(255), nullable=False)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    gender_id = db.Column(db.String(32), db.ForeignKey('gender.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, first_name, last_name, city_id, address, user_id, gender_id):
        self.first_name = first_name
        self.last_name = last_name
        self.city_id = city_id
        self.address = address
        self.user_id = user_id
        self.gender_id = gender_id

def profile_form(profile):
    return {
        "id": profile.id,
        "first_name": profile.first_name,
        "last_name": profile.last_name,
        "city_id": profile.city_id,
        "address": profile.address,
        "user_id": profile.user_id,
        "gender_id": profile.gender_id,
        'gender_name':profile.gender.name,
                'city_name':profile.city.name,

        "created_at": profile.created_at.isoformat() if profile.created_at else None
    }


# ------------------ City ------------------
class City(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(64), nullable=False)

    # Relationships
    profiles = db.relationship('Profile', backref='city', lazy='dynamic')
    checkouts = db.relationship('CheckOut', backref='city', lazy='dynamic')

    def __init__(self, name):
        self.name = name

def city_form(city):
    return {
        "id": city.id,
        "name": city.name
    }


# ------------------ Gender ------------------
class Gender(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(32), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    profiles = db.relationship('Profile', backref='gender', lazy='dynamic')
    products = db.relationship('Product', backref='gender', lazy='dynamic')

    def __init__(self, name):
        self.name = name

def gender_form(gender):
    return {
        "id": gender.id,
        "name": gender.name,
        "created_at": gender.created_at.isoformat() if gender.created_at else None
    }


# ------------------ Category ------------------
class Category(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(32), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    products = db.relationship('Product', backref='category', lazy='dynamic')

    def __init__(self, name):
        self.name = name

def category_form(category):
    return {
        "id": category.id,
        "name": category.name,
        "created_at": category.created_at.isoformat() if category.created_at else None
    }

class Color(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(32), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    products = db.relationship('Product', backref='color', lazy='dynamic')

    def __init__(self, name):
        self.name = name

def color_form(category):
    return {
        "id": category.id,
        "name": category.name,
        "created_at": category.created_at.isoformat() if category.created_at else None
    }


class Size(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(32), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    products = db.relationship('Product', backref='size', lazy='dynamic')

    def __init__(self, name):
        self.name = name

def size_form(category):
    return {
        "id": category.id,
        "name": category.name,
        "created_at": category.created_at.isoformat() if category.created_at else None
    }


# ------------------ Product ------------------
class Product(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    name = db.Column(db.String(500), nullable=False)
    img= db.Column(db.String(100), nullable=False)
    price = db.Column(db.Float, nullable=False)
    stock = db.Column(db.Integer, default=0)
    gender_id = db.Column(db.String(32), db.ForeignKey('gender.id'))
    category_id = db.Column(db.String(32), db.ForeignKey('category.id'))
    color_id = db.Column(db.String(32), db.ForeignKey('color.id'))
    size_id = db.Column(db.String(32), db.ForeignKey('size.id'))
    is_active = db.Column(db.Boolean, default=True)
    description = db.Column(db.Text, nullable=False)
    stars = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))

    # Relationships
    wishlist_items = db.relationship('WishList', backref='product', lazy='dynamic')
    cart_items = db.relationship('AddToCart', backref='product', lazy='dynamic')
    order_items = db.relationship('OrderItem', backref='product', lazy='dynamic')

    def __init__(self, name, price, stock, gender_id, category_id,size_id,color_id,description, img, stars=0, is_active=True, user_id=None):
        self.name = name
        self.price = price
        self.stock = stock
        self.gender_id = gender_id
        self.category_id = category_id
        self.size_id = size_id
        self.color_id = color_id
        self.description = description
        self.img = img
        self.stars = stars
        self.is_active = is_active
        self.user_id = user_id
def product_form(product):
    return {
        "id": product.id,
        "name": product.name,
        "price": product.price,
        "stock": product.stock,
        "gender_id": product.gender_id,
        "category_id": product.category_id,
        "size_id": product.size_id,
        "color_id": product.color_id,
        "category_name": product.category.name if product.category else None,
        "gender_name": product.gender.name if product.gender else None,
        "size_name": product.size.name if product.size else None,
        "color_name": product.color.name if product.color else None,
        "description": product.description,
        "stars": product.stars,
        "is_active": product.is_active,
        "created_at": product.created_at.isoformat() if product.created_at else None,
        "img": product.img  
    }
# ------------------ WishList ------------------
class WishList(db.Model):
    __tablename__ = "wishlist"
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    product_id = db.Column(db.String(32), db.ForeignKey('product.id'))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, user_id, product_id):
        self.user_id = user_id
        self.product_id = product_id

def wishlist_form(wishlist):
    return {
        "id": wishlist.id,
        "user_id": wishlist.user_id,
        "product_id": wishlist.product_id,
        "created_at": wishlist.created_at.isoformat() if wishlist.created_at else None
    }


# ------------------ AddToCart ------------------
class AddToCart(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    product_id = db.Column(db.String(32), db.ForeignKey('product.id'))
    quantity = db.Column(db.Integer, default=1)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, user_id, product_id, quantity=1):
        self.user_id = user_id
        self.product_id = product_id
        self.quantity = quantity

def cart_form(cart):
    return {
        "id": cart.id,
        "user_id": cart.user_id,
        "product_id": cart.product_id,
        "quantity": cart.quantity,
        "created_at": cart.created_at.isoformat() if cart.created_at else None
    }


# ------------------ CheckOut ------------------
class CheckOut(db.Model):
    __tablename__ = "checkout"
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    first_name = db.Column(db.String(32), nullable=False)
    last_name = db.Column(db.String(32), nullable=False)
    city_id = db.Column(db.String(32), db.ForeignKey('city.id'))
    zip_code = db.Column(db.String(32), nullable=False)
    country = db.Column(db.String(64), nullable=False)
    address = db.Column(db.String(255), nullable=False)
    status = db.Column(db.String(32), default='pending')  # pending, completed, canceled, shipped
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Relationships
    order_items = db.relationship('OrderItem', backref='checkout', lazy='dynamic')
    payments = db.relationship('Payment', backref='checkout', lazy='dynamic')

    def __init__(self, user_id, first_name, last_name, city_id, zip_code, country, address, status='pending'):
        self.user_id = user_id
        self.first_name = first_name
        self.last_name = last_name
        self.city_id = city_id
        self.zip_code = zip_code
        self.country = country
        self.address = address
        self.status = status

def checkout_form(checkout):
    return {
        "id": checkout.id,
        "user_id": checkout.user_id,
        "first_name": checkout.first_name,
        "last_name": checkout.last_name,
        "city_id": checkout.city_id,
        "zip_code": checkout.zip_code,
        "country": checkout.country,
        "address": checkout.address,
        "status": checkout.status,
        "created_at": checkout.created_at.isoformat() if checkout.created_at else None
    }

# ------------------ OrderItem ------------------
class OrderItem(db.Model):
    __tablename__ = "order_item"
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    checkout_id = db.Column(db.String(32), db.ForeignKey('checkout.id'))
    product_id = db.Column(db.String(32), db.ForeignKey('product.id'))
    quantity = db.Column(db.Integer, default=1)
    price = db.Column(db.Float, nullable=False)  # Price per unit, float is okay here

    def __init__(self, checkout_id, product_id, quantity, price):
        self.checkout_id = checkout_id
        self.product_id = product_id
        self.quantity = quantity
        self.price = price

def order_item_form(order_item):
    return {
        "id": order_item.id,
        "checkout_id": order_item.checkout_id,
        "product_id": order_item.product_id,
        "quantity": order_item.quantity,
        "price": order_item.price,
    }

# ------------------ Payment ------------------
class Payment(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    checkout_id = db.Column(db.String(32), db.ForeignKey('checkout.id'))
    stripe_payment_intent_id = db.Column(db.String(100), nullable=False)
    
    # Store amount in **cents as integer** for Stripe compatibility
    amount = db.Column(db.Integer, nullable=False)
    
    # Use 3-letter ISO currency code (lowercase)
    currency = db.Column(db.String(10), default='eur')
    
    status = db.Column(db.String(32), default='pending')  # succeeded, failed, etc.
    payment_method = db.Column(db.String(32))  # e.g., card
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, user_id, checkout_id, stripe_payment_intent_id, amount, currency='eur', status='pending', payment_method=None):
        self.user_id = user_id
        self.checkout_id = checkout_id
        self.stripe_payment_intent_id = stripe_payment_intent_id
        self.amount = amount
        self.currency = currency
        self.status = status
        self.payment_method = payment_method

def payment_form(payment):
    return {
        "id": payment.id,
        "user_id": payment.user_id,
        "checkout_id": payment.checkout_id,
        "stripe_payment_intent_id": payment.stripe_payment_intent_id,
        "amount": payment.amount,
        "currency": payment.currency,
        "status": payment.status,
        "payment_method": payment.payment_method,
        "created_at": payment.created_at.isoformat() if payment.created_at else None
    }

# ------------------ PaymentMethod ------------------
class PaymentMethod(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    user_id = db.Column(db.String(32), db.ForeignKey('user.id'))
    stripe_payment_method_id = db.Column(db.String(100), nullable=False)
    brand = db.Column(db.String(50))
    last4 = db.Column(db.String(4))
    exp_month = db.Column(db.Integer)
    exp_year = db.Column(db.Integer)
    is_default = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, user_id, stripe_payment_method_id, brand=None, last4=None, exp_month=None, exp_year=None, is_default=False):
        self.user_id = user_id
        self.stripe_payment_method_id = stripe_payment_method_id
        self.brand = brand
        self.last4 = last4
        self.exp_month = exp_month
        self.exp_year = exp_year
        self.is_default = is_default

def payment_method_form(payment_method):
    return {
        "id": payment_method.id,
        "user_id": payment_method.user_id,
        "stripe_payment_method_id": payment_method.stripe_payment_method_id,
        "brand": payment_method.brand,
        "last4": payment_method.last4,
        "exp_month": payment_method.exp_month,
        "exp_year": payment_method.exp_year,
        "is_default": payment_method.is_default,
        "created_at": payment_method.created_at.isoformat() if payment_method.created_at else None
    }

# ------------------ Refund ------------------
class Refund(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    payment_id = db.Column(db.String(32), db.ForeignKey('payment.id'))
    stripe_refund_id = db.Column(db.String(100), nullable=False)
    
    # Also store amount in **cents as integer**
    amount = db.Column(db.Integer, nullable=False)
    
    reason = db.Column(db.String(255))
    status = db.Column(db.String(32), default='pending')  # succeeded, failed
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, payment_id, stripe_refund_id, amount, reason=None, status='pending'):
        self.payment_id = payment_id
        self.stripe_refund_id = stripe_refund_id
        self.amount = amount
        self.reason = reason
        self.status = status

def refund_form(refund):
    return {
        "id": refund.id,
        "payment_id": refund.payment_id,
        "stripe_refund_id": refund.stripe_refund_id,
        "amount": refund.amount,
        "reason": refund.reason,
        "status": refund.status,
        "created_at": refund.created_at.isoformat() if refund.created_at else None
    }

# ------------------ StripeEvent ------------------
class StripeEvent(db.Model):
    id = db.Column(db.String(32), primary_key=True, default=get_uuid)
    event_id = db.Column(db.String(100), nullable=False)
    payload = db.Column(db.Text)
    received_at = db.Column(db.DateTime, default=datetime.utcnow)

    def __init__(self, event_id, payload):
        self.event_id = event_id
        self.payload = payload

def stripe_event_form(event):
    return {
        "id": event.id,
        "event_id": event.event_id,
        "payload": event.payload,
        "received_at": event.received_at.isoformat() if event.received_at else None
    }
