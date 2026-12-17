from playwright.sync_api import sync_playwright
import http.server,threading
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),http.server.SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium')
 t=b.new_page()
 t.on('console',lambda m:print(m.text[:200]))
 t.goto('http://127.0.0.1:%d/'%server.server_port)
 t.wait_for_function("!!window.document.querySelector('p').textContent.includes('entries')")
 for q in ['missing my childhood','putting things off until tomorrow','refuse an invite nicely','fear of heights']:
  for mode in [False,True]:
   print(q,mode,t.evaluate("""async ([q,m])=>{document.querySelector('textarea').value=q;document.querySelector('#smart').checked=m;await search();return [...document.querySelectorAll('h2')].slice(0,3).map(x=>x.textContent)}""",[q,mode]))
   assert 'unavailable' not in t.locator('p').inner_text()
