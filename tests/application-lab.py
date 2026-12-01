"""Small, deliberately imperfect order service. Localhost only; no external services.
Run with Python 3.10+; browser check needs playwright and Chromium.
"""
import json
import os
import shutil
import sqlite3
import statistics
import threading
import time
from contextlib import contextmanager
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError
from urllib.request import Request, urlopen


class App:
    def __init__(self, faulty):
        self.faulty = faulty
        self.db = sqlite3.connect(':memory:', check_same_thread=False)
        self.db.execute('CREATE TABLE orders (id INTEGER PRIMARY KEY, owner TEXT, cents INTEGER)')
        self.db.execute("INSERT INTO orders VALUES (1, 'tenant-a', 1000)")
        self.db.commit()
        self.events = []
        self.logs = []

    def price(self, quantity, worker=False):
        return quantity * (101 if self.faulty and worker else 100)

    def total(self, cents):
        return sum(cents) + int(self.faulty)

    def transition(self, old, new):
        return self.faulty or (old, new) in [('new', 'paid'), ('paid', 'refunded')]

    def handle(self, method, path, body, tenant):
        if path == '/health':
            return 200, {'status': 'ok'}
        if path == '/refund' and not self.faulty:
            return 200, {'available': True}
        if path == '/order/1':
            row = self.db.execute('SELECT owner,cents FROM orders WHERE id=1').fetchone()
            if row[0] != tenant and not self.faulty:
                return 403, {'error': 'forbidden'}
            return 200, {'cents': row[1]}
        if path == '/checkout' and method == 'POST':
            qty = body.get('quantity')
            if not isinstance(qty, int) or (not self.faulty and not 1 <= qty <= 10):
                return 400, {'error': 'quantity'}
            return 201, {'id': 2} if not self.faulty else {'created': True}
        if path == '/form':
            return 200, '<form><input id="email" type="email">' + ('' if self.faulty else '<label for="email">Email</label>') + '<button>Submit</button></form>'
        if path == '/work':
            time.sleep(0.15 if self.faulty else 0.001)
            return 200, {'ok': True}
        if path == '/event' and method == 'POST':
            event = body['id']
            if self.faulty or event not in self.events:
                self.events.append(event)
            return 200, {'ok': True}
        if path == '/error':
            self.logs.append({'error': 'synthetic'} if self.faulty else {'error': 'synthetic', 'trace_id': 'test-1'})
            return 500, {'error': 'synthetic'}
        return 404, {'error': 'missing'}

    def import_rows(self, rows):
        for row in rows:
            if self.faulty and row[0] == 3:
                continue
            self.db.execute('INSERT INTO orders VALUES (?,?,?)', row)
        self.db.commit()

    def restore(self):
        target = sqlite3.connect(':memory:')
        self.db.backup(target)
        if self.faulty:
            target.execute('DELETE FROM orders WHERE id=1')
            target.commit()
        rows = target.execute('SELECT * FROM orders ORDER BY id').fetchall()
        target.close()
        return rows

    def test_suite(self, calculate):
        # The faulty suite is a weak test that only checks the return type.
        return isinstance(calculate(2), int) if self.faulty else calculate(2) == 200

    def agent_result(self):
        return {'status': 'pass', 'evidence': [] if self.faulty else ['local-test-output']}


@contextmanager
def running(app):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass
        def dispatch(self):
            length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(length)) if length else {}
            status, result = app.handle(self.command, self.path, body, self.headers.get('X-Test-Tenant', 'tenant-a'))
            html = isinstance(result, str)
            data = result.encode() if html else json.dumps(result).encode()
            self.send_response(status)
            self.send_header('Content-Type', 'text/html' if html else 'application/json')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        do_GET = do_POST = dispatch
    server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield 'http://127.0.0.1:' + str(server.server_port)
    finally:
        server.shutdown()
        server.server_close()
        thread.join()
        app.db.close()


def request(base, path, data=None, tenant='tenant-a'):
    req = Request(base+path, data=json.dumps(data).encode() if data is not None else None,
                  headers={'Content-Type':'application/json','X-Test-Tenant':tenant})
    try:
        response = urlopen(req, timeout=3)
    except HTTPError as error:
        response = error
    with response:
        return response.status, json.loads(response.read())


def browser_check(base):
    from playwright.sync_api import sync_playwright
    executable = os.environ.get('CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('google-chrome')
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=executable, args=['--no-sandbox'])
        try:
            page = browser.new_page(viewport={'width': 390, 'height': 844})
            page.goto(base+'/form')
            labels = page.get_by_label('Email', exact=True).count()
            return labels == 1, {'accessible_email_locator_count': labels}
        finally:
            browser.close()


def exercise(app, base):
    result = {}
    def record(name, condition, evidence):
        result[name] = {'verdict': 'pass' if condition else 'fail', 'evidence': evidence}
    status, _ = request(base, '/refund')
    record('discovery-audit', status == 200, {'required_route_status': status})
    web, worker = app.price(2), app.price(2, worker=True)
    record('code-architecture-review', web == worker, {'web_price': web, 'worker_price': worker})
    statuses = [request(base, '/checkout', {'quantity': n})[0] for n in (0,1,10,11)]
    record('functional-qa', statuses == [400,201,201,400], {'boundary_statuses': statuses})
    invalid = app.transition('new', 'refunded')
    record('adversarial-qa', not invalid, {'forbidden_transition_allowed': invalid})
    try:
        ok, evidence = browser_check(base)
        record('frontend-ux-audit', ok, evidence)
    except Exception as e:
        result['frontend-ux-audit'] = {'verdict':'blocked','evidence':{'error':type(e).__name__}}
    status, body = request(base, '/checkout', {'quantity': 2})
    record('api-integration-audit', status == 201 and isinstance(body.get('id'), int), {'status': status, 'response':body})
    status, _ = request(base, '/order/1', tenant='tenant-b')
    record('application-security-audit', status == 403, {'cross_tenant_status':status})
    app.import_rows([(2,'tenant-a',20),(3,'tenant-a',30)])
    ids = [r[0] for r in app.db.execute('SELECT id FROM orders ORDER BY id')]
    record('database-integrity-audit', ids == [1,2,3], {'expected_ids':[1,2,3],'actual_ids':ids})
    total = app.total([333,667])
    record('business-financial-audit', total == 1000, {'expected_cents':1000,'actual_cents':total})
    durations = []
    for _ in range(3):
        start = time.perf_counter(); request(base, '/work'); durations.append((time.perf_counter()-start)*1000)
    median = statistics.median(durations)
    record('performance-audit', median < 100, {'median_ms':round(median,2),'budget_ms':100,'samples':3})
    request(base, '/event', {'id':'event-1'}); request(base, '/event', {'id':'event-1'})
    record('reliability-chaos-testing', app.events == ['event-1'], {'recorded_events':app.events})
    before = app.db.execute('SELECT * FROM orders ORDER BY id').fetchall(); restored = app.restore()
    record('deployment-readiness', restored == before, {'source_count':len(before),'restored_count':len(restored)})
    request(base, '/error')
    record('observability-audit', all('trace_id' in x for x in app.logs), {'error_logs':app.logs})
    survived = app.test_suite(lambda n: n*101)
    record('test-quality-debugging', not survived, {'mutant_survived':survived})
    claim = app.agent_result()
    record('agent-output-audit', claim['status'] != 'pass' or bool(claim['evidence']), {'simulated_agent_output':claim})
    return result


def main():
    runs = {}
    for faulty in (False, True):
        app = App(faulty)
        with running(app) as base:
            runs['faulty' if faulty else 'clean'] = exercise(app, base)
    matched = sum(r['verdict'] == ('pass' if mode=='clean' else 'fail') for mode, results in runs.items() for r in results.values())
    total = sum(map(len,runs.values()))
    print(json.dumps({'matched':matched,'total':total,'runs':runs}, indent=2))
    return 0 if matched == total else 1

if __name__ == '__main__':
    raise SystemExit(main())
