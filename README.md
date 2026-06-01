# Random Quote Generator App

A simple and responsive web app that fetches random inspirational quotes from an external API and allows users to generate new quotes or share them on Twitter.

## Features

- Fetches random quotes from an external API
- Displays quote and author dynamically
- "New Quote" button to generate a new quote
- "Tweet Quote" button to share quotes on Twitter
- Simple and clean UI

## Built With

- HTML
- CSS
- JavaScript (Vanilla JS)
- DummyJSON Quotes API

## API Used

Random quotes are fetched from:

https://dummyjson.com/quotes/random

## How It Works

- On page load, a random quote is fetched from the API
- Clicking **New Quote** fetches and displays another quote
- Clicking **Tweet** opens Twitter with pre-filled quote text

## Tweet Feature

Quotes are shared using Twitter Web Intent:

https://twitter.com/intent/tweet?text=YOUR_TEXT
