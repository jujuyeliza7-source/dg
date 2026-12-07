# Opcional: prueba la página en tu compu con  python servidor.py
import http.server, os, webbrowser
os.chdir(os.path.dirname(os.path.abspath(__file__)))
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8000), http.server.SimpleHTTPRequestHandler)
webbrowser.open("http://127.0.0.1:8000")
srv.serve_forever()
