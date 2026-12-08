import os
import webview

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    html_path = os.path.join(base_dir, "bug-buster", "index.html")

    webview.create_window(
        title="BUG BUSTER // DEBUG PROTOCOL",
        url=f"file://{html_path}",
        width=460,
        height=820,
        resizable=True,
        background_color="#050911"
    )
    webview.start()

if __name__ == "__main__":
    main()