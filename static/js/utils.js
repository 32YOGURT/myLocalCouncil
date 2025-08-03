export function calculateTotal(dataArray, target) {
    return dataArray.reduce((sum, data) => sum + Number(data[target] + '000'), 0);
}

export function toKRNumStyle(num) {
    let returnText = ''
    if (num >= 100000000) {
        const tempNum = Math.floor(num / 10000)
        returnText = (Math.floor(tempNum / 10000)).toString() + '억 ' + ((tempNum % 10000)).toString() + '만' 
    } else {
        returnText = (Math.floor(num / 10000)).toString() + '만' 
    }

    return returnText;
}

export async function findPreviousData(presentYear, presentState, presentGovernment) {
    const response = await $.ajax({
        type: "GET",
        url: "/data-fetch",
        data: {
            'year' : presentYear-1,
            'wa_laf_hg_nm' : presentState,
            'laf_hg_nm' : presentGovernment,
        }
    })

    return response['NTASEX']['1']['row']
}