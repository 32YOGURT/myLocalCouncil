import { calculateTotal } from './utils.js';

export function tableSetup(results) {   
    $('#view-switch-btn').addClass('d-none');
    $('#timeSeries-btn').removeClass('d-none');
    $('#comparison-btn').removeClass('d-none');

    $('#table-head').empty(); 
    $('#table-body').empty(); 

    // 표 머리글 삽입
    $('#table-head').append(`
        <tr>
            <th class="text-start">세목명</th>
            <th class="text-end">당해년도 예산 총계액</th>
            <th class="text-end">1인당 예산</th>
        </tr>
    `);

    // 표 본문 삽입
    for (let result of results) {
        const Expense = Number(result['bdty_tott_amt'] + '000').toLocaleString('ko-KR');
        const perPersonExpense = Number(result['psby_exps'] + '000').toLocaleString('ko-KR');

        $('#table-body').append(`
            <tr>
                <td class='fw-medium'>${result['aemk_nm']}</th>
                <td class="text-end text-muted">${Expense}</td>
                <td class="text-end text-muted">${perPersonExpense}</td>
            </tr>
        `);
    }
}

export function timeSeriesTableSetup(year, newObj) {
    // bdty_tott_amt - 총합
    // psby_exps - 1인당 예산

    $('#view-switch-btn').removeClass('d-none');
    $('#comparison-btn').addClass('d-none');

    $('#table-head').empty(); 
    $('#table-body').empty(); 

    let bodyText = ``;
    for (let x=0; x < newObj[year].length; x++) {
        bodyText += `<tr><td class='fw-medium'>${newObj[year][x]['aemk_nm']}</td>`;
        for (let y = year; y > year - 5; y--) {
            if (!newObj[y][x]) {
                bodyText += `<td class="text-end text-muted">-</td>`;
            } else {
                bodyText += `
                    <td class="data-cell text-end text-muted" 
                        data-total=${Number(newObj[y][x]['bdty_tott_amt'] + '000').toLocaleString('ko-KR')} 
                        data-per-person=${Number(newObj[y][x]['psby_exps'] + '000').toLocaleString('ko-KR')}>
                    ${Number(newObj[y][x]['bdty_tott_amt'] + '000').toLocaleString('ko-KR')}
                    </td>`;
            }
        }
        bodyText += `</tr>`;
    }

    let headText = `<tr><th class="text-start">세목명</th>`;
    for (let y = year; y > year - 5; y--) {
        headText += `<th class="text-end fw-semibold">${y}년</th>`
    }
    headText += `</tr>`;

    bodyText += `<tr><td class='fw-medium'>총계</td>`
    for (let y = year; y > year - 5; y--) {
        bodyText += `
            <td class="data-cell text-end fw-semibold"
                data-total=${calculateTotal(newObj[y], 'bdty_tott_amt').toLocaleString('ko-KR')}
                data-per-person=${calculateTotal(newObj[y], 'psby_exps').toLocaleString('ko-KR')}>
                ${calculateTotal(newObj[y], 'bdty_tott_amt').toLocaleString('ko-KR')}
            </td>`;
    }
    bodyText += `</tr>`;
    
    $('#table-head').append(headText);
    $('#table-body').append(bodyText);
}

export function RegionalTableSetup(data) {
    $('#view-switch-btn').removeClass('d-none');
    $('#timeSeries-btn').addClass('d-none');

    $('#table-head').empty(); 
    $('#table-body').empty(); 
    
    console.log(data[0]);
    for (let item of data) {
        console.log(Object.keys(item));
    }

    console.log(data.filter(item => item['laf_hg_nm'] == '인천남동구'));
    let a = data.filter(item => item['aemk_nm'] == '의정활동비')
    console.log(a.reduce((acc, cur) => acc + Number(cur['bdty_tott_amt'] + '000'), 0));

    // $('#table-head').append(headText);
    // $('#table-body').append(bodyText);

}