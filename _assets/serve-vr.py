import ssl
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from subprocess import check_output

root = Path(__file__).resolve().parent

class Handler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        file = Path(super().translate_path(path)).resolve()
        relative = file.relative_to(root) if root in file.parents else Path('.')
        if (file != root and root not in file.parents) or any(
            part.startswith('.') or part.lower().endswith(('.pem', '.key'))
            for part in relative.parts
        ):
            return '/dev/null/blocked'
        return str(file)

    def list_directory(self, path):
        self.send_error(403)

if __name__ == '__main__':
    import os
    os.chdir(root)
    ip = check_output(['ipconfig', 'getifaddr', 'en0'], text=True).strip()
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain('kingdom/kingdom.pem', 'kingdom/kingdom-key.pem')
    with ThreadingHTTPServer((ip, 8443), Handler) as server:
        server.socket = context.wrap_socket(server.socket, server_side=True)
        print(f'https://{ip}:8443/')
        server.serve_forever()
