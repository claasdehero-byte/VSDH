import eel
import os
import sys
import traceback

# Error logging for bundled app
log_file = os.path.join(os.path.expanduser("~"), "hygiene_lab_log.txt")

def log_error(msg):
    with open(log_file, "a") as f:
        f.write(msg + "\n")

try:
    # Determine the base directory for resources
    if getattr(sys, 'frozen', False):
        # If the app is run from a bundle
        base_dir = sys._MEIPASS
    else:
        # If the app is run from a normal Python script
        base_dir = os.path.dirname(os.path.abspath(__file__))

    log_error(f"Starting app. Base dir: {base_dir}")

    # Initialize Eel with the base directory
    eel.init(base_dir)

    # Launch the app
    # Set jinja_templates if needed, but not here.
    # We use 'chrome' as default, but fallback to 'default' if it fails
    eel.start('index.html', size=(1280, 800), mode='chrome', port=0)

except Exception as e:
    log_error(f"CRASH: {str(e)}")
    log_error(traceback.format_exc())
