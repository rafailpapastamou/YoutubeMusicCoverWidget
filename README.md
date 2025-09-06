# YoutubeMusicCover Widget

A minimal Übersicht widget that displays the **current YouTube Music cover** using the [th-ch/Youtube-Music](https://github.com/th-ch/youtube-music) desktop client API.

---

## Features

- Shows the album/track cover
- Updates automatically every 2 seconds
- Customizable in size and position

---

## Installation

1. **Download the widget**
2. Copy the `YoutubeMusicCover.widget.zip` to your Übersicht widgets folder
3. Extract the zip inside the widgets folder
4. Replace the **TOKEN** placeholder in `YoutubeMusicCover.jsx` with your own token (see below)  

---

## Setting up the API

1. Open the **Youtube Music desktop client**  
2. Enable the **API server** in **Plugins -> API Server**
3. Make sure to enter **localhost** as the hostname and **9863** as the port  
4. Open the Swagger UI in your browser:
http://localhost:9863/swagger
5. Go to the `/auth/{id}` endpoint
6. Enter any string as your `id` (e.g., `widget`) and execute the request  
7. Copy the `accessToken` from the JSON response  

---

## Adding Your Token

1. Open `YoutubeMusicCover.jsx`  
2. Replace the placeholder:
const TOKEN = "YOUR_ACCESS_TOKEN_HERE";
3. Save

---

## Customization

- **Position:** Change `top` and `left` in the `container` style
- **Size:** Adjust `width` and `height` of the cover in the `cover` style
- **Refresh interval:** Modify `refreshFrequency` in milliseconds
- **Additional info:** You can customize the widget to display the song title, artist name, or other details. This version only shows the cover for a clean, minimal look.

---

## Screenshot

![YoutubeMusicCover Widget](screenshot.jpg)

---

## License
MIT License. This widget is based on the [th-ch/Youtube-Music](https://github.com/th-ch/youtube-music) desktop client.