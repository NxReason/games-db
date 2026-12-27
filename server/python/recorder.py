import sys
import json
import threading
import time
from pathlib import Path
from uuid import uuid4

from pynput import keyboard
from PIL import ImageGrab, Image

running = True

screenshot_dir = Path(__file__).resolve().parent.parent / \
    "uploads" / "screenshots"
screenshot_dir.mkdir(parents=True, exist_ok=True)


def send_message(data):
    print(json.dumps(data), flush=True)


def capture():
    time.sleep(0.3)
    image = ImageGrab.grabclipboard()

    if not isinstance(image, Image.Image):
        send_message({
            "type": "capture_failed",
            "message": "No image found in clipboard"
        })
        return

    filename = f"{uuid4().hex}.png"
    image.save(screenshot_dir / filename, "PNG")

    send_message({
        "type": "screenshot_saved",
        "filename": filename
    })


def read_command():
    global running

    for line in sys.stdin:
        try:
            command = json.loads(line)
            if command["type"] == "stop":
                running = False
                break
        except (json.JSONDecodeError, KeyError):
            send_message({
                "type": "error",
                "message": "Invalid command"
            })


def on_press(key):
    if key == keyboard.Key.print_screen:
        send_message({"type": "screenshot_pressed"})
        threading.Thread(
            target=capture,
            daemon=True
        ).start()


def main():
    command_thread = threading.Thread(
        target=read_command,
        daemon=True
    )
    command_thread.start()

    listener = keyboard.Listener(on_press=on_press)
    listener.start()

    send_message({"type": "started"})

    while running:
        # send_message({
        #     "type": "heartbeat",
        #     "timestamp": time.time()
        # })
        threading.Event().wait(0.5)

    listener.stop()
    send_message({"type": "stopped"})


if __name__ == '__main__':
    main()
