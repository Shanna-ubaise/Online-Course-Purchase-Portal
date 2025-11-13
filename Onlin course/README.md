# Online Course Purchase Portal

A small **React + Django** application where users can register, view courses, add courses to cart, make test payments (Stripe/Razorpay), and view purchased courses.

---

## Features

- User registration & login using **JWT** (via `djangorestframework_simplejwt`)
- View available courses
- Add courses to cart & place orders
- View purchased courses
- Admin can see sales summary
- Payment integration for testing via **Stripe** or **Razorpay**

---

## Backend (Django)

1. create & activate venv
2. pip install -r requirements.txt
3. copy `.env.example` to `.env` and fill values
4. python manage.py migrate
5. python manage.py createsuperuser
6. python manage.py runserver


