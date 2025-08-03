from flask import Flask, render_template, request, redirect, url_for, jsonify
from fetch import fetch

app = Flask(__name__)

@app.route('/')
def selection():
    return render_template('selection.html')

@app.route('/data-fetch', methods=['GET'])
def get_data_fetch():
    fyr = request.args.get('year')
    wa_laf_hg_nm = request.args.get('wa_laf_hg_nm')
    laf_hg_nm = request.args.get('laf_hg_nm')
    
    data = fetch(fyr, wa_laf_hg_nm, laf_hg_nm)
    return data

@app.route('/data-table', methods=['GET'])
def data_table():
    fyr = request.args.get('year')
    wa_laf_hg_nm = request.args.get('wa_laf_hg_nm')
    laf_hg_nm = request.args.get('laf_hg_nm')

    return jsonify({'redirect_url': url_for('data_table_redirect', year=fyr, state=wa_laf_hg_nm, government=laf_hg_nm)})

@app.route('/data-table/<year>/<state>/<government>', methods=['GET'])
def data_table_redirect(year, state, government):
    data = fetch(year, state, government)
    return render_template('data_table.html', data=data)

if __name__ == '__main__':
    app.run('0.0.0.0', port=5000, debug=True)

