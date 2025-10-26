#!/bin/bash

echo "Setting up Dashboard Clone Project..."
echo

echo "Checking if Node.js is installed..."
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js from https://nodejs.org/"
    echo "After installing Node.js, run this script again."
    exit 1
fi

echo "Node.js is installed. Checking npm..."
if ! command -v npm &> /dev/null; then
    echo "npm is not available. Please reinstall Node.js."
    exit 1
fi

echo "Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo
    echo "Setup completed successfully!"
    echo
    echo "To start the development server, run:"
    echo "  npm start"
    echo
    echo "The application will open at http://localhost:3000"
    echo
else
    echo
    echo "Setup failed. Please check the error messages above."
    echo
fi
