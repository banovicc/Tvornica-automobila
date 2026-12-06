# Tvornica automobila 🚗

A mobile car dealership app with a used-car marketplace and an Audi model configurator. Final project.

## About

The project has two parts:

- **Carsalon** – the mobile app (React Native + Expo) with two sections, selected from the bottom navigation bar:
  - **Rabljena (Used)** – browse a catalog of used cars
  - **Konfiguriraj (Configure)** – explore the current Audi Croatia model lineup
- **Datahandle** – a small Flask REST API that fetches and reshapes model data from the Audi Croatia configurator, so the app gets a clean JSON response.

## Features

**Used cars**
- Landing screen with a call to action
- Two-column car grid with image, title and price
- Live search by car name
- Filters: year range, fuel type and price range
- Car details screen (year, mileage, fuel, transmission, description, price)
- "Add vehicle" form with photo picker (in progress)

**Configurator**
- Audi model classes with background and model images
- Expandable list of sub-models for each class
- Model details: fuel type, gearbox, drive type and starting price
- Loading and error states for network requests

## Tech Stack

**App:** React Native, Expo, Expo Router, Axios, Expo Image Picker

**API:** Python, Flask, Flask-CORS, Requests

## API Endpoints

| Method | Endpoint            | Description                                      |
| ------ | ------------------- | ------------------------------------------------ |
| GET    | `/api/models`       | All model classes with their sub-models          |
| GET    | `/api/model/<code>` | Details for a single model (specs, price, variants) |

## Project Structure

```
Tvornica-automobila/
├── Carsalon/      # Expo / React Native app
└── Datahandle/    # Flask API
```

## Getting Started

### 1. Start the API

```bash
cd Datahandle
pip install flask flask-cors requests
python app.py
```

The server runs on `http://0.0.0.0:5000`.

### 2. Start the app

```bash
cd Carsalon
npm install
npx expo start
```

> **Note:** the app calls the API at `http://192.168.56.1:5000`. Replace this with your computer's local IP address in `ModelPage.jsx` and `Model.jsx`.

## Author

[banovicc](https://github.com/banovicc)
