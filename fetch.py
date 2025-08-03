import requests
import ssl
from requests.adapters import HTTPAdapter
from urllib3.poolmanager import PoolManager

# Create a custom SSL context
context = ssl.create_default_context()
context.set_ciphers('DEFAULT@SECLEVEL=1')
context.check_hostname = False
context.verify_mode = ssl.CERT_NONE

class TlsAdapter(HTTPAdapter):
    def __init__(self, ssl_context=None, **kwargs):
        self.ssl_context = ssl_context
        super().__init__(**kwargs)

    def init_poolmanager(self, connections, maxsize, block=False):
        self.poolmanager = PoolManager(
            num_pools=connections,
            maxsize=maxsize,
            block=block,
            ssl_context=self.ssl_context
        )

def fetch(fyr, wa_laf_hg_nm=None, laf_hg_nm=None):
    fyr = str(fyr)

    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0 Safari/537.36'
    }

    # Create a session and mount the adapter
    session = requests.session()
    session.mount('https://', TlsAdapter(ssl_context=context))

    url = 'https://www.lofin365.go.kr/lf/hub/NTASEX'
    params = {
        'Key':'WJZAU1000368720250711021834QKFPA',
        'Type': 'json',
        'pSize' : 1000,
        'fyr': fyr,
        'wa_laf_hg_nm': wa_laf_hg_nm,
        'laf_hg_nm': laf_hg_nm,
    }

    try:
        response = session.get(url, params=params, headers=headers)
        response.raise_for_status()
        data = response.json()
        return data
    
    except requests.exceptions.RequestException as e:
        print(f"An error occurred: {e}")
        return None

    return response

