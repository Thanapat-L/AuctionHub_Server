import requests

url = "https://gexoszezmyjkoimbicgv.supabase.co/rest/v1/"
try:
    r = requests.get(url, timeout=5)
    print("OK -> status:", r.status_code)
    print("headers:", r.headers)
except Exception as e:
    print("ERROR ->", e)
