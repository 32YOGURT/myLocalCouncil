import { calculateTotal, toKRNumStyle, findPreviousData } from "./utils.js";
import { fetchRegionalData, fetchTimeSeriesData } from "./button.js";
import { RegionalTableSetup, tableSetup, timeSeriesTableSetup } from "./component.js";

const results = receivedData['NTASEX']['1']['row'];

// 상단 부분 채우기
const pathname = $(location).attr('pathname').split('/');
const governmentName = pathname[4].slice(pathname[3].length);

$('#title').text(`${decodeURIComponent(pathname[3])} ${decodeURIComponent(governmentName)} 지방의회 관련 경비`);
$('#sub-title').text(`${pathname[2]}년도 예산 편성`);

// 중앙 표 삽입
tableSetup(results);

// 하단 카드 채우기 
const totalExpense = calculateTotal(results, 'bdty_tott_amt')
const totalPerPersonExpense = calculateTotal(results, 'psby_exps')

$('#table-body').append(`
    <tr>
        <td class='fw-medium'>총계</td>
        <td class="text-end fw-semibold">${totalExpense.toLocaleString('ko-KR')}</td>
        <td class="text-end fw-semibold">${totalPerPersonExpense.toLocaleString('ko-KR')}</td>
    </tr>
`);

const totalExpenseText = toKRNumStyle(totalExpense)
const totalPerPersonExpenseText = toKRNumStyle(totalPerPersonExpense)

// 작년 데이터
const previousData = await findPreviousData(Number(pathname[2]), decodeURIComponent(pathname[3]), decodeURIComponent(pathname[4]))
const previousTotalExpense = calculateTotal(previousData, 'bdty_tott_amt')
const previousPerPersonExpense = calculateTotal(previousData, 'psby_exps')

// 성장률 계산
const expenseGrowthRate = (totalExpense - previousTotalExpense) / previousTotalExpense * 100
const perPersonExpenseGrowthRate = (totalPerPersonExpense - previousPerPersonExpense) / previousPerPersonExpense * 100
const numOfPersonGrowth = results[0]['atc_val_num'] - previousData[0]['atc_val_num']

$('#total-expense').text(`${totalExpenseText}원`)
$('#growth-rate').text(expenseGrowthRate > 0 ? `+${expenseGrowthRate.toFixed(1)}% 증가` : `${expenseGrowthRate.toFixed(1)}% 감소`)

$('#footer-total-expense').text(`${totalExpenseText}원`)
$('#footer-expense-growth-rate').text(expenseGrowthRate >= 0 ? `전년 대비 +${expenseGrowthRate.toFixed(1)}% 증가` : `전년 대비 ${expenseGrowthRate.toFixed(1)}% 감소`)

$('#footer-total-per-person-expense').text(`${totalPerPersonExpenseText}원`)
$('#footer-per-person-growth-rate').text(perPersonExpenseGrowthRate >= 0 ? `전년 대비 +${perPersonExpenseGrowthRate.toFixed(1)}% 증가` : `전년 대비 ${perPersonExpenseGrowthRate.toFixed(1)}% 감소`)

$('#footer-num-of-person').text(`${results[0]['atc_val_num']}명`)
$('#footer-num-of-person-growth').text(numOfPersonGrowth >= 0 ? `전년 대비 ${numOfPersonGrowth}명 증가` : `전년 대비 ${Math.abs(numOfPersonGrowth)}명 감소`)

// 버튼 클릭 이벤트 핸들러 등록
$('#timeSeries-btn').on('click', async function () {
    if ($('#view-switch-btn').hasClass('d-none')) {
        const result = await fetchTimeSeriesData(Number(pathname[2]), decodeURIComponent(pathname[3]), decodeURIComponent(pathname[4]))
        timeSeriesTableSetup(Number(pathname[2]), result.newObj);
        $('#timeSeries-btn').empty();
        $('#timeSeries-btn').append(`<i class="bi bi-arrow-left"></i> 되돌아가기`);
    } else {
        // 이미 시계열 데이터가 보이는 상태 (되돌아가기 버튼 클릭)
        tableSetup(results);
        $('#timeSeries-btn').empty();
        $('#timeSeries-btn').append(`<i class="bi bi-calendar3"></i> 5년간 시계열 데이터`);
    }
});

$('#comparison-btn').on('click', async function () {
    if ($('#view-switch-btn').hasClass('d-none')) {
        const result = await fetchRegionalData(Number(pathname[2]), decodeURIComponent(pathname[3]), decodeURIComponent(pathname[4]))
        RegionalTableSetup(result);
        $('#comparison-btn').empty();
        $('#comparison-btn').append(`<i class="bi bi-arrow-left"></i> 되돌아가기`);
    } else {
        // 이미 지역 평균 데이터가 보이는 상태 (되돌아가기 버튼 클릭)
        tableSetup(results);
        $('#comparison-btn').empty();
        $('#comparison-btn').append(`<i class="bi bi-bar-chart-line"></i> 지역 평균 비교`);
    }
});

$('#view-switch-btn').on('click', function () {
    if ($('#view-switch-btn').data('view-type') == 'total') {
        // 현재 상태가 전체 금액 보기일 때 -> 1인당 예산액 보여주기
        $('td.data-cell').map(function() {
            $(this).text($(this).data('per-person'))
        })

        $('#view-switch-btn').empty();
        $('#view-switch-btn').append('<i class="bi-bar-chart-line-fill"></i> 예산액 총합 보기')
        $('#view-switch-btn').data('view-type', 'per-person');
    } else if ($('#view-switch-btn').data('view-type') == 'per-person') {
        // 현재 상태가 1인당 금액 보기일 때 -> 전체 금액 보여주기
        $('td.data-cell').map(function() {
            $(this).text($(this).data('total'))
        })

        $('#view-switch-btn').empty();
        $('#view-switch-btn').append('<i class="bi bi-person-fill"></i> 1인당 예산액 보기')
        $('#view-switch-btn').data('view-type', 'total');
    }
});